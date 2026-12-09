"""End-to-end check of the preview: amounts (slider + typing), hard limits, steps, outcome, aanvraag indienen, layout."""
import pathlib, sys, subprocess, time, json
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parents[1]
BASE = "http://127.0.0.1:8765/test/"
src = (root / "test" / "fixture.html").read_text()
def page_with(rules_url, name):
    (root / "test" / f"_{name}.html").write_text(src.replace("RULES_URL", rules_url))
    return BASE + f"_{name}.html"
url = page_with("../rules.json", "main")
rj = json.loads((root / "rules.json").read_text()); rj["loan"]["ltvMax"] = 0.7
(root / "test" / "_rules_alt.json").write_text(json.dumps(rj))
url_alt = page_with("_rules_alt.json", "alt")
url_404 = page_with("does-not-exist.json", "missing")
url_pre = page_with("../rules.json", "prefill") + "?waarde=800000&bedrag=500000&looptijd=50&doel=herfin&type=winkel"
server = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1"], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
shots = root / "test" / "shots"; shots.mkdir(exist_ok=True)
fails = []

def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond: fails.append(msg)

def setrange(page, key, v):
    page.eval_on_selector(f'[data-dc="{key}"]', "(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}", str(v))

def typenum(page, key, v):
    page.fill(f'[data-dc="{key}"]', str(v)); page.dispatch_event(f'[data-dc="{key}"]', "blur")

def txt(page, key): return page.inner_text(f'[data-dc="{key}"]').strip()
def val(page, key): return page.input_value(f'[data-dc="{key}"]')

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in [("mobile", {"width": 390, "height": 844}), ("desktop", {"width": 1280, "height": 900})]:
        page = b.new_page(viewport=vp)
        errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        sent = {}
        def on_console(m):
            if "[financieringscheck] dry run" in m.text and len(m.args) >= 3:
                sent[m.args[1].json_value()] = {(x["objectTypeId"], x["name"]): x["value"] for x in m.args[2].json_value()["fields"]}
        page.on("console", on_console)
        page.route("https://dns.google/**", lambda r: r.fulfill(status=200, content_type="application/json",
            body='{"Status":3}' if "nietbestaand" in r.request.url else '{"Status":0,"Answer":[{"type":15,"data":"10 mx.example.nl."}]}'))
        page.goto(url); page.wait_for_timeout(300)
        page.screenshot(path=str(shots / f"{name}-1.png"), full_page=True)
        ow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        check(ow <= 0, f"{name}: no horizontal scroll (overflow {ow}px)")

        # amounts: slider and typed field stay in sync, typed amounts are kept exactly
        setrange(page, "waarde", 500000)
        check(val(page, "wIn") == "€ 500.000", f"{name}: slider updates the amount field ({val(page,'wIn')})")
        typenum(page, "wIn", "878000")
        check(val(page, "wIn") == "€ 878.000", f"{name}: typed value formatted ({val(page,'wIn')})")
        check(page.input_value('[data-dc="waarde"]') == "875000" or page.input_value('[data-dc="waarde"]') == "878000", f"{name}: slider follows typed value ({page.input_value('[data-dc=\"waarde\"]')})")
        typenum(page, "bIn", "€ 526.800")
        check(txt(page, "ltvTxt") == "60,0%", f"{name}: LTV uses exact typed amounts ({txt(page,'ltvTxt')})")
        page.click('[data-s="bedrag"][data-d="1"]')
        check(val(page, "bIn") == "€ 550.000", f"{name}: + button steps from the typed amount ({val(page,'bIn')})")

        # hard limits on step 1
        typenum(page, "wIn", "1000000"); typenum(page, "bIn", "800000")
        check(page.is_visible('[data-dc="limitErr"]') and "75%" in txt(page, "limitErr") and "€ 750.000" in txt(page, "limitErr"), f"{name}: LTV 80% shows error with max loan ({txt(page,'limitErr')[:60]})")
        check(page.is_disabled('[data-dc="toStep2"]') and "dc-off" in page.get_attribute('[data-dc="toStep2"]', "class"), f"{name}: next button greyed out at LTV 80%")
        check(txt(page, "stat") == "LTV te hoog", f"{name}: status 'LTV te hoog' ({txt(page,'stat')})")
        check(page.is_hidden('[data-dc="bHint"]'), f"{name}: hint replaced by the limit message")
        page.wait_for_timeout(1700)
        dl = page.evaluate("(window.dataLayer||[]).filter(e=>e.event==='financieringscheck').map(e=>e.dc_action+':'+(e.dc_reason||''))")
        check("limit_block:ltv_high" in dl, f"{name}: limit_block ltv_high measured ({[d for d in dl if 'limit' in d]})")
        typenum(page, "bIn", "90000")
        check(page.is_disabled('[data-dc="toStep2"]') and "vanaf" in txt(page, "limitErr"), f"{name}: amount under 100k blocked")
        typenum(page, "wIn", "9000000"); typenum(page, "bIn", "5500000")
        check(page.is_disabled('[data-dc="toStep2"]') and "maximaal" in txt(page, "limitErr"), f"{name}: amount over 5 mln blocked")

        # valid case: 500k value, 300k loan, 60 mnd -> 250k free, 5k/yr
        typenum(page, "wIn", "1000000"); typenum(page, "bIn", "700000")
        h_ok = page.eval_on_selector('section[data-step="1"]', "e=>e.getBoundingClientRect().height")
        typenum(page, "bIn", "800000")
        h_bad = page.eval_on_selector('section[data-step="1"]', "e=>e.getBoundingClientRect().height")
        check(abs(h_ok - h_bad) < 1, f"{name}: no layout shift when the limit message appears ({h_ok:.0f} vs {h_bad:.0f})")
        typenum(page, "wIn", "500000"); typenum(page, "bIn", "300000")
        check(page.is_hidden('[data-dc="limitErr"]') and not page.is_disabled('[data-dc="toStep2"]'), f"{name}: no error and button active within limits")
        page.click('[data-dc="toStep2"]')
        check(page.is_visible('section[data-step="2"]'), f"{name}: step 2 reached")
        check(txt(page, "cVrij") == "€ 250.000" and txt(page, "cAfl") == "€ 5.000 per jaar", f"{name}: repayment ({txt(page,'cVrij')} / {txt(page,'cAfl')})")
        check(page.get_attribute('[data-dc="looptijd"]', "max") == "6", f"{name}: term slider ends at 60 months")
        setrange(page, "looptijd", 3)
        check(txt(page, "lOut") == "2 jaar" and txt(page, "cAfl") == "Geen", f"{name}: 24 mnd, no repayment")
        check("opslag" not in txt(page, "lHint").lower(), f"{name}: no surcharge text ({txt(page,'lHint')})")
        setrange(page, "looptijd", 6)
        check(txt(page, "lOut") == "5 jaar" and "ok" in page.get_attribute('[data-dc="lHint"]', "class"), f"{name}: 60 mnd preferred")
        check(page.query_selector('[data-g="aanvrager"] [data-v="onderneming"]') and page.query_selector('[data-g="aanvrager"] [data-v="bv"]') is None, f"{name}: applicant is onderneming / privé")
        check("Foto" not in txt(page, "docs"), f"{name}: no photo in documents")
        check("Rients" in page.inner_text('section[data-step="2"]'), f"{name}: documents go to Rients")
        page.click('[data-dc="prevBtn"]')
        check(page.is_visible('section[data-step="1"]'), f"{name}: 'Vorige stap' goes to step 1")
        page.click('[data-dc="toStep2"]')
        page.screenshot(path=str(shots / f"{name}-2.png"), full_page=True)
        page.click('section[data-step="2"] [data-go="3"]')

        # step 3
        check(page.query_selector('[data-g="bank"]') is None, f"{name}: bank question removed")
        check(page.query_selector('input[data-dc="urg"]') is None and page.query_selector('[data-g="urg"]'), f"{name}: urgency is a single select")
        page.fill('[data-dc="bijzTxt"]', "Ik ben een starter")
        page.click('[data-dc="toResult"]'); page.wait_for_timeout(100)
        check(page.is_visible('section[data-step="3"]') and "rond" in txt(page, "urgErr"), f"{name}: urgency required")
        page.click('[data-g="urg"] [data-v="3_maanden"]')
        check(txt(page, "urgErr") == "", f"{name}: urgency error clears")
        page.screenshot(path=str(shots / f"{name}-3.png"), full_page=True)
        page.click('[data-dc="toResult"]')

        # outcome: no report gate, the application form right away
        check("Kansrijk" in txt(page, "oTitle") and "in behandeling" in txt(page, "oTitle"), f"{name}: kansrijk title ({txt(page,'oTitle')})")
        check(page.query_selector('[data-dc="gate"]') is None and page.query_selector('form[data-dc-form="report"]') is None, f"{name}: no report gate or report form")
        check(page.query_selector('[data-dc="optsBox"]') is None, f"{name}: no 'Zo kan het wel' box")
        check(page.is_visible('[data-dc="detail"]') and page.is_visible('form[data-dc-form="case"]'), f"{name}: application form shown directly")
        check(txt(page, "dRente") == "6,50% – 8,00%", f"{name}: rate 6,5-8,0 ({txt(page,'dRente')})")
        check(txt(page, "dAfl") == "€ 5.000" and txt(page, "dFee") == "€ 8.850", f"{name}: repayment + fee ({txt(page,'dAfl')} / {txt(page,'dFee')})")
        w = page.eval_on_selector('label.dc-cbx', "el => el.getBoundingClientRect().width")
        check(w > 200, f"{name}: consent label not squeezed ({w:.0f}px)")
        page.screenshot(path=str(shots / f"{name}-4-result.png"), full_page=True)

        lk = page.eval_on_selector('[data-dc="meetLink"]', "e=>getComputedStyle(e).position")
        check(lk == "static", f"{name}: call button not positioned by host CSS ({lk})")
        page.click('[data-dc="meetLink"]'); page.wait_for_timeout(300)
        shown = page.evaluate("(() => { const m = document.querySelector('[data-dc-meeting]'); return !!m && getComputedStyle(m).display === 'flex'; })()")
        if name == "desktop":
            check(shown, f"{name}: call button opens meeting pop-up")
            page.click('[data-dc-meeting] [data-dc-close]'); page.wait_for_timeout(100)
        else:
            check(not shown, f"{name}: call button skips the pop-up on mobile")
        check(page.get_attribute('[data-dc="meetLink"]', "href").startswith("https://meetings-eu1.hubspot.com/rients-teernstra"), f"{name}: call links to Rients")

        # application validation + submit
        page.wait_for_timeout(4000)  # bot timer
        cf = 'form[data-dc-form="case"]'
        def err(): return page.inner_text(cf + ' [data-dc-err]').strip()
        page.click(cf + ' [type="submit"]'); page.wait_for_timeout(200)
        check("voornaam" in err(), f"{name}: firstname required")
        page.focus(cf + ' [name="firstname"]')
        dl = page.evaluate("(window.dataLayer||[]).filter(e=>e.event==='financieringscheck').map(e=>e.dc_action)")
        check(dl.count("form_start") == 1, f"{name}: form_start once ({dl.count('form_start')})")
        page.fill(cf + ' [name="firstname"]', "Sanne"); page.click(cf + ' [type="submit"]'); page.wait_for_timeout(200)
        check("achternaam" in err(), f"{name}: lastname required")
        page.fill(cf + ' [name="lastname"]', "de Vries"); page.fill(cf + ' [name="email"]', "x@mailinator.com")
        page.fill(cf + ' [name="phone"]', "06 1234 5678"); page.fill(cf + ' [name="company"]', "De Vries Vastgoed BV")
        page.fill(cf + ' [name="address"]', "Oudegracht 12"); page.fill(cf + ' [name="postcode_vastgoed"]', "3511 AB"); page.fill(cf + ' [name="plaatsnaam_vastgoed"]', "Utrecht")
        page.click(cf + ' [type="submit"]'); page.wait_for_timeout(400)
        check("Tijdelijke" in err(), f"{name}: disposable e-mail blocked")
        page.fill(cf + ' [name="email"]', "sanne@nietbestaand-kantoor.nl"); page.click(cf + ' [type="submit"]'); page.wait_for_timeout(400)
        check("kan geen e-mail" in err(), f"{name}: NXDOMAIN blocked")
        page.fill(cf + ' [name="email"]', "sanne.devries@gmail.com"); page.click(cf + ' [type="submit"]'); page.wait_for_timeout(1100)
        check(page.is_visible('[data-dc="caseDone"]') and page.is_hidden('[data-dc="caseWrap"]'), f"{name}: confirmation shown (Gmail allowed)")
        check("Taxatierapport" in txt(page, "dSend") and "Foto" not in txt(page, "dSend"), f"{name}: list of documents to send")
        check(page.get_attribute('[data-dc="mailDocs"]', "href").startswith("mailto:rients@briqwise.com?subject="), f"{name}: mail button to Rients")
        check(page.is_visible('[data-dc="cMail"]') and txt(page, "cMail") == "rients@briqwise.com", f"{name}: address visible as text")
        gm = page.get_attribute('[data-dc="gmailDocs"]', "href"); ol = page.get_attribute('[data-dc="outlookDocs"]', "href")
        check(gm.startswith("https://mail.google.com/mail/?view=cm&fs=1&to=rients%40briqwise.com&su=Stukken%20financieringsaanvraag%20Oudegracht%2012%2C%20Utrecht"), f"{name}: Gmail link ({gm})")
        check(ol.startswith("https://outlook.office.com/mail/deeplink/compose?to=rients%40briqwise.com&subject=Stukken%20financieringsaanvraag%20Oudegracht"), f"{name}: Outlook link ({ol})")
        check(page.get_attribute('[data-dc="gmailDocs"]', "target") == "_blank", f"{name}: webmail opens in new tab")
        page.context.grant_permissions(["clipboard-read", "clipboard-write"])
        page.click('[data-dc="copyMail"]'); page.wait_for_timeout(150)
        check("ok" in page.get_attribute('[data-dc="copyMail"]', "class") and "Gekopieerd" in page.inner_html('[data-dc="copyMail"]'), f"{name}: copy button confirms")
        ab = page.locator('[data-dc="cMail"]').bounding_box()
        check(ab["height"] < 30, f"{name}: address on one line ({ab['height']:.0f}px)")
        page.screenshot(path=str(shots / f"{name}-6-copied.png"), full_page=True)
        check(page.evaluate("navigator.clipboard.readText()") == "rients@briqwise.com", f"{name}: address on clipboard")
        dl = page.evaluate("(window.dataLayer||[]).filter(e=>e.dc_action==='docs_mail').map(e=>e.dc_via)")
        check(dl == ["copy"], f"{name}: docs_mail copy tracked ({dl})")
        bx = [page.locator(f'[data-dc="{k}"]').bounding_box() for k in ("gmailDocs", "outlookDocs")]
        vw = page.viewport_size["width"]
        side = abs(bx[0]["y"] - bx[1]["y"]) < 2
        check(side if vw > 700 else (bx[1]["y"] > bx[0]["y"] + 20), f"{name}: webmail buttons {'side by side' if vw > 700 else 'stacked'} at {vw}px")
        page.screenshot(path=str(shots / f"{name}-5-done.png"), full_page=True)
        cs = sent.get("caseSubmit", {}); L, K = "2-138893726", "2-139157927"
        check("report" not in sent, f"{name}: no report submission")
        for key, v in [(("0-1", "firstname"), "Sanne"), (("0-1", "lastname"), "de Vries"), (("0-1", "email"), "sanne.devries@gmail.com"), (("0-1", "phone"), "06 1234 5678"),
                       (("0-1", "company"), "De Vries Vastgoed BV"), (("0-2", "name"), "De Vries Vastgoed BV"), (("0-1", "contact_type"), "Debtor"),
                       (("0-1", "dc_term_months"), "60"), (("0-1", "dc_applicant_type"), "onderneming"), (("0-1", "dc_urgency"), "3_maanden"),
                       (("0-1", "dc_special_circumstances_text"), "Ik ben een starter"), (("0-1", "dc_outcome"), "dossier_aanvullen"),
                       ((K, "collateral_financing_type"), "purchase"), ((K, "collateral_country_code"), "nl"), ((L, "loan_duration_imp"), "60"),
                       ((L, "loan_amount"), "300000"), (("0-1", "appraisal_value"), "500000"), (("0-1", "ltv"), "60.00"), (("0-1", "postcode_vastgoed"), "3511AB")]:
            check(cs.get(key) == v, f"{name}: case sends {key[1]}={cs.get(key)}")
        for gone in ["dc_bank_declined", "dc_special_circumstances", "dc_guarantee_amount", "address"]:
            check(("0-1", gone) not in cs, f"{name}: {gone} not sent")
        check("Bijzonderheden: Ik ben een starter" in cs.get(("0-1", "dc_report_summary"), ""), f"{name}: summary has bijzonderheden")

        # knockout path
        page.goto(url); page.wait_for_timeout(200)
        page.click('[data-dc="toStep2"]'); page.click('section[data-step="2"] [data-go="3"]')
        top = lambda: page.eval_on_selector('[data-g="urg"]', "e=>e.getBoundingClientRect().top")
        page.wait_for_timeout(400)  # let the step animation finish
        y0 = top()
        page.click('[data-g="eig"] [data-v="opstal"]')
        check(page.is_visible('[data-dc="koMsg3"]') and "Erfpacht kan wel" in txt(page, "koMsg3") and txt(page, "statWhy") == "Recht van opstal", f"{name}: opstal reason next to the button + status")
        check(page.is_disabled('[data-dc="toResult"]') and "dc-off" in page.get_attribute('[data-dc="toResult"]', "class"), f"{name}: 'Bekijk uitkomst' greyed out on opstal")
        page.click('[data-g="excl"] [data-v="ja"]')
        check("bijzonderheden" in txt(page, "koMsg3"), f"{name}: casino tenant hint refers to bijzonderheden")
        check(abs(top() - y0) < 1, f"{name}: no layout shift above the buttons on a knock-out")
        dl = page.evaluate("(window.dataLayer||[]).filter(e=>e.event==='financieringscheck').map(e=>e.dc_action+':'+(e.dc_reason||''))")
        check("knockout:opstal" in dl and "knockout:branche" in dl and dl.count("knockout:opstal") == 1, f"{name}: knockout events once per reason ({[d for d in dl if d.startswith('knockout')]})")
        page.screenshot(path=str(shots / f"{name}-7-ko.png"), full_page=True)
        page.click('[data-g="excl"] [data-v="nee"]'); page.click('[data-g="eig"] [data-v="vol"]')
        check(not page.is_disabled('[data-dc="toResult"]') and page.is_hidden('[data-dc="koMsg3"]'), f"{name}: button active again without knock-out")
        # privé + eigen gebruik blocks step 2
        page.click('[data-dc="prevBtn"]')
        page.click('[data-g="gebruik"] [data-v="eigen"]'); page.click('[data-g="aanvrager"] [data-v="prive"]')
        check(page.is_disabled('[data-dc="toStep3"]') and "Wft" in txt(page, "koMsg2"), f"{name}: consumer financing blocks step 2")
        page.click('[data-g="aanvrager"] [data-v="onderneming"]')
        check(not page.is_disabled('[data-dc="toStep3"]'), f"{name}: step 2 active again")

        # maatwerk: privé without the box 3 criteria still gets the application form
        page.goto(url); page.wait_for_timeout(200)
        page.click('[data-dc="toStep2"]')
        page.click('[data-g="aanvrager"] [data-v="prive"]'); page.click('[data-g="box3"] [data-v="nee"]')
        page.click('section[data-step="2"] [data-go="3"]'); page.click('[data-g="urg"] [data-v="1_maand"]'); page.click('[data-dc="toResult"]')
        check("Maatwerk" in txt(page, "oTitle") and "Rients" in txt(page, "oTitle"), f"{name}: maatwerk title ({txt(page,'oTitle')})")
        check(page.is_visible('form[data-dc-form="case"]'), f"{name}: maatwerk also gets the application form")
        page.screenshot(path=str(shots / f"{name}-6-maatwerk.png"), full_page=True)

        # prefill from URL
        page.goto(url_pre); page.wait_for_timeout(300)
        check(page.is_visible('[data-dc="prefill"]'), f"{name}: prefill note shown")
        check(val(page, "wIn") == "€ 800.000" and val(page, "bIn") == "€ 500.000", f"{name}: prefill amounts ({val(page,'wIn')} / {val(page,'bIn')})")
        check("on" in page.get_attribute('[data-g="doel"] [data-v="herfin"]', "class") and "on" in page.get_attribute('[data-g="type"] [data-v="winkel"]', "class"), f"{name}: prefill doel + type")
        check(txt(page, "lOut") == "4 jaar", f"{name}: looptijd 50 snaps to 4 jaar ({txt(page,'lOut')})")
        page.goto(url); page.wait_for_timeout(200)
        check(page.is_hidden('[data-dc="prefill"]'), f"{name}: no prefill note without parameters")
        check(not errs, f"{name}: no JS errors {errs}")
        page.close()
    pg = b.new_page()
    pg.goto(url); pg.wait_for_timeout(500)
    check(pg.get_attribute("[data-dc-root]", "data-dc-rules") == "remote", "rules.json loaded from URL")
    pg.goto(url_alt); pg.wait_for_timeout(500)
    check(pg.inner_text('[data-dc="tickMaxL"]') == "max 70%", "alt rules: LTV max label follows rules.json")
    typenum(pg, "wIn", "1000000"); typenum(pg, "bIn", "725000")
    check("70%" in pg.inner_text('[data-dc="limitErr"]'), "alt rules: 72,5% LTV blocked under 70% cap")
    pg.goto(url_404); pg.wait_for_timeout(600)
    check(pg.get_attribute("[data-dc-root]", "data-dc-rules") == "built-in", "missing rules.json -> built-in fallback")
    check(pg.inner_text('[data-dc="tickMaxL"]') == "max 75%", "fallback uses built-in 75%")
    pg.close()
    b.close()
server.terminate()

print("\n%d failure(s)" % len(fails)); sys.exit(1 if fails else 0)

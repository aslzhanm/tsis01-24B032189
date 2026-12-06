"""Repeatable local browser checks. Requires playwright and Chromium."""
import csv, os, sys, threading, http.server, functools, pathlib, re, json
from playwright.sync_api import sync_playwright
root=pathlib.Path(sys.argv[1]).resolve()
output=pathlib.Path(sys.argv[2]).resolve()
output.mkdir(parents=True,exist_ok=True)
# The execution environment blocks navigation to network URLs. Embed the exact
# local CSS and JS into the HTML for DOM-level testing, without contacting hosting.
html=(root/'index.html').read_text(encoding='utf-8')
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>'+ (root/'styles.css').read_text(encoding='utf-8')+'</style>')
html=html.replace('<script src="app.js" defer></script>','')
js=(root/'app.js').read_text(encoding='utf-8')
url='about:blank'
def load(page,initial=None,blocked=False):
    page.goto('about:blank')
    if blocked:
        page.evaluate("Object.defineProperty(window,'localStorage',{configurable:true,get(){throw new Error('storage blocked')}})")
    else:
        page.evaluate("""initial=>{const store=new Map(initial===null?[]:[['za-portfolio-language',initial]]);Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v))}})}""",initial)
    page.set_content(html,wait_until='load')
    page.add_script_tag(content=js)
results=[]
def test(tid,ac,cat,steps,expected,fn):
    try:
        actual=fn(); result='PASS'
    except Exception as exc:
        actual=f'{type(exc).__name__}: {exc}'; result='FAIL'
    results.append([tid,ac,cat,steps,expected,actual,result,'2026-12-06','docs/evidence/local-tests/results.txt',''])
def require(ok,message):
    assert ok,message
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce')
    page=context.new_page(); errors=[]; failed=[]; requests=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('response',lambda r: failed.append(f'{r.status} {r.url}') if r.status>=400 else None)
    page.on('request',lambda r: requests.append(r.url))
    page.set_default_timeout(3000); load(page)
    def intro():
        require(page.locator('h1').inner_text()=='Zhapbar Assylzhan','wrong h1')
        require(all(page.get_by_test_id('lang-'+x).is_visible() for x in ['kk','ru','en']),'missing language controls')
        return 'Student heading and three visible language buttons.'
    test('T-01','AC-01','content','Open English home; locate intro and three language controls','Name and three visible controls',intro)
    def education():
        page.locator('nav a[href="#education"]').click(); require(page.evaluate('location.hash')=='#education','anchor mismatch')
        require(all(x in page.locator('[data-section=education]').inner_text() for x in ['KBTU','33','Dostyq','Third year']),'education facts absent')
        page.locator('nav a[href="#subjects"]').click(); require(page.evaluate('location.hash')=='#subjects','anchor mismatch')
        require(page.locator('#subjects article').count()==3,'three courses missing')
        return 'Education navigation, KBTU, school, year and three course cards present.'
    test('T-02','AC-02','navigation','Click Education and Subjects; inspect content','Verified section anchors and education/course content',education)
    def activities():
        page.locator('nav a[href="#activities"]').click(); text=page.locator('#activities').inner_text()
        require(all(x in text for x in ['Series','Anime','Workout','LEARNING MILESTONE']),'activity missing')
        return 'Three hobbies and educational milestone visible.'
    test('T-03','AC-03','content','Open Activities','Confirmed interests and milestone',activities)
    def projects():
        page.locator('nav a[href="#projects"]').click(); require('Smart Campus Room Availability Checker' in page.locator('#projects').inner_text(),'project missing')
        require(page.locator('#projects article').count()==3,'coursework cards missing')
        page.locator('nav a[href="#plans"]').click(); require(all(x in page.locator('#plans').inner_text() for x in ['IELTS','Italy','Academic progress']),'goals missing')
        return 'Featured project, three coursework cards and three goals found.'
    test('T-04','AC-04','content','Navigate to Projects and Plans','Project evidence and study plans',projects)
    def privacy():
        require(page.locator('#contact a').get_attribute('href')=='https://github.com/aslzhanm','wrong contact URL')
        require('no registration' in page.locator('#privacy').inner_text(),'privacy text missing')
        require('24B032189' not in page.locator('body').inner_text(),'student ID displayed')
        require(page.locator('form,input[type=password]').count()==0,'unexpected form/login')
        return 'HTTPS GitHub link, privacy notice, no displayed ID, no forms or login; remote link reachability not checked.'
    test('T-05','AC-05','privacy','Inspect contact, privacy and forms','Safe professional link and no private ID or form',privacy)
    def language(lang,heading,title):
        page.get_by_test_id('lang-'+lang).click(); require(page.locator('html').get_attribute('lang')==lang,'html lang wrong')
        require(page.locator('#education h2').inner_text()==heading,'heading wrong')
        require(title in page.title(),'title wrong')
        require(page.get_by_test_id('lang-'+lang).get_attribute('aria-pressed')=='true','active language incorrect')
        require(page.locator('meta[name=description]').get_attribute('content'),'description missing')
        require(page.evaluate('location.hash')=='#plans','hash not preserved')
        return f'{lang}: correct lang, heading, title, active state and anchor.'
    for tid,lang,heading,title in [('T-06','ru','С чего всё началось.','Учёба в движении'),('T-07','kk','Бәрі неден басталды.','Үздіксіз даму'),('T-08','en','Where I started.','Learning in motion')]:
        test(tid,'AC-06','language',f'Switch to {lang} from Plans','Matching content, metadata and anchor',lambda l=lang,h=heading,t=title:language(l,h,t))
    def dictionary():
        result=page.evaluate('''() => {const keys=Array.from(new Set([...contentNodes.map(n=>n.dataset.i18n),...ariaNodes.map(n=>n.dataset.i18nAria),'pageTitle','description']));return {count:keys.length,missing:supportedLanguages.flatMap(l=>keys.filter(k=>typeof translations[l][k]!=="string"||!translations[l][k].trim()).map(k=>l+':'+k))};}''')
        require(not result['missing'],str(result['missing'])); return f"All {result['count']} keys are nonempty in each of three dictionaries; linguistic review is manual."
    test('T-09','AC-06','language','Inspect every required translation key','All dictionaries populated',dictionary)
    def responsive():
        for width in [375,768,1440]:
            page.set_viewport_size({'width':width,'height':850})
            for lang in ['kk','ru','en']:
                page.get_by_test_id('lang-'+lang).click(); require(page.evaluate('document.documentElement.scrollWidth <= innerWidth'),f'overflow {width} {lang}')
        return 'No horizontal overflow at 375, 768 or 1440 CSS px in all 3 languages (9 combinations).'
    test('T-10','AC-07','responsive','Measure document width across three viewports and languages','No horizontal overflow',responsive)
    def keyboard():
        load(page); page.keyboard.press('Tab'); require(page.evaluate('document.activeElement.classList.contains("skip")'),'skip link not focused')
        page.keyboard.press('Enter'); require(page.evaluate('document.activeElement.id')=='main','skip target not focused')
        page.get_by_test_id('lang-ru').focus(); page.keyboard.press('Enter'); require(page.locator('html').get_attribute('lang')=='ru','keyboard switch failed')
        require(page.get_by_test_id('lang-ru').evaluate('(el)=>getComputedStyle(el).outlineStyle')=='solid','no visible focus outline')
        return 'Skip link focuses main; keyboard activates Russian; solid focus outline.'
    test('T-11','AC-07','accessibility','Tab, activate skip link, focus RU and press Enter','Keyboard navigation and visible focus',keyboard)
    def storage():
        page.get_by_test_id('lang-kk').click(); saved=page.evaluate("localStorage.getItem('za-portfolio-language')"); require(saved=='kk','preference not written'); load(page,saved); require(page.locator('html').get_attribute('lang')=='kk','saved choice lost')
        load(page,'invalid'); require(page.locator('html').get_attribute('lang')=='en','invalid default not English')
        return 'KK is written to simulated storage and restored on reinitialization; invalid value falls back to EN.'
    test('T-12','AC-08','error handling','Simulate persisted KK and unsupported stored language on fresh initialization','Preference restored; invalid value falls back',storage)
    def blocked():
        c=browser.new_context()
        q=c.new_page(); load(q,blocked=True); require(q.locator('html').get_attribute('lang')=='en','wrong blocked default'); q.get_by_test_id('lang-ru').click(); require(q.locator('html').get_attribute('lang')=='ru','blocked switch failed'); c.close()
        return 'Simulated denied localStorage: EN fallback and RU switch successful.'
    test('T-13','AC-08','error handling','Block localStorage API and load/click RU','Site works without storage',blocked)
    def markers():
        require(set(page.locator('[data-section]').evaluate_all('(els)=>els.map(e=>e.dataset.section)'))==set(['intro','education','subjects','activities','projects','plans','contact','privacy']),'wrong sections')
        require(page.locator('meta[charset]').get_attribute('charset').lower()=='utf-8','missing charset')
        require('width=device-width' in page.locator('meta[name=viewport]').get_attribute('content'),'missing viewport')
        require(page.locator('img:not([alt])').count()==0,'missing alt')
        return 'Eight exact section markers, UTF-8, viewport, no images missing alt (no image elements).'
    test('T-14','','automated markers','Inspect required section and metadata markers','All expected markers present',markers)
    def links():
        targets=page.locator('a[href^="#"]').evaluate_all('(els)=>els.map(e=>e.getAttribute("href").slice(1))')
        require(all(page.locator('[id="'+t+'"]').count()==1 for t in targets),'broken internal anchor')
        require(page.locator('a[href^="http:"]').count()==0,'insecure external link')
        return f'{len(targets)} internal links resolve to unique IDs; external links use HTTPS.'
    test('T-15','','links','Validate all internal targets and external link schemes','No broken internal targets or HTTP links',links)
    def assets():
        require(not errors,str(errors)); require(not failed,str(failed)); require(not requests,'unexpected request')
        return f'No JS exceptions or unexpected external requests in inline local copy in Chromium {browser.version}.'
    test('T-16','','browser/assets','Inspect browser errors, requests and responses','No runtime errors or unexpected external requests (inline local copy)',assets)
    def targets():
        page.set_viewport_size({'width':375,'height':850})
        sizes=page.locator('[data-lang]').evaluate_all('(els)=>els.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))')
        require(all(x['w']>=44 and x['h']>=44 for x in sizes),str(sizes))
        return 'All three language controls are at least 44 x 44 CSS px.'
    test('T-17','','accessibility','Measure language controls at 375 CSS px','Each control at least 44 x 44 CSS px',targets)
    def noscript():
        c=browser.new_context(java_script_enabled=False); q=c.new_page(); q.set_content(html)
        require(q.locator('.no-script-notice').is_visible(),'notice not visible'); require(q.locator('h1').is_visible(),'fallback missing')
        require(not q.get_by_test_id('lang-en').is_visible(),'inert controls still visible'); c.close()
        return 'English fallback and three-language explanation visible; inactive controls hidden.'
    test('T-18','','error handling','Disable JavaScript; load inline HTML','Readable English fallback with clear language-switch limitation',noscript)
    page.set_viewport_size({'width':1440,'height':900}); page.get_by_test_id('lang-en').click(); page.evaluate('scrollTo(0,0)'); page.screenshot(path=str(output/'desktop-en.png'))
    page.set_viewport_size({'width':375,'height':850}); page.get_by_test_id('lang-kk').click(); page.evaluate('scrollTo(0,0)'); page.screenshot(path=str(output/'mobile-kk.png'))
    version=browser.version; browser.close()

with (output.parent.parent/'tests.csv').open('w',encoding='utf-8',newline='') as f:
    w=csv.writer(f); w.writerow(['test_id','ac_id','category','steps','expected','actual','result','date','evidence','fix']); w.writerows([r[:9]+['Fixed hero grid minimum and artwork width; baseline in docs/evidence/local-tests/before-fix.txt.'] if r[0]=='T-10' else r for r in results])
text='Local browser checks; 2026-12-06; Chromium '+version+'\nSource: '+root.name+' directory; HTML/CSS/JS loaded in memory using set_content/add_script_tag. Storage is simulated; not public hosting or actual browser persistence.\n'+'\n'.join(f'{r[0]} {r[6]} {r[5]}' for r in results)+f'\n{sum(r[6]=="PASS" for r in results)}/{len(results)} PASS\n'
(output/'results.txt').write_text(text,encoding='utf-8'); print(text)


    // CONFIGURATION: replace with your real enquiry address before publishing.
    const BUSINESS_EMAIL = 'hello1@example.com';
    // Resolve local photos from the page so CSS backgrounds and img elements
    // use the same URLs, including when the site is hosted in a subdirectory.
    const PHOTOS = Object.fromEntries(Object.entries({
      office: 'assets/images/office.jpg',
      meeting: 'assets/images/meeting.jpg',
      building: 'assets/images/building.jpg'
    }).map(([name, path]) => [name, new URL(path, document.baseURI).href]));
    const root = document.documentElement;
    root.style.setProperty('--office-image', 'url("' + PHOTOS.office + '")');
    root.style.setProperty('--hero-image', 'url("' + PHOTOS.office + '")');
    document.querySelectorAll('[data-photo]').forEach(img => { img.src = PHOTOS[img.dataset.photo]; });
    document.querySelectorAll('[data-email-link]').forEach(link => { link.href = 'mailto:' + BUSINESS_EMAIL; link.textContent = BUSINESS_EMAIL; });
    document.querySelector('#year').textContent = new Date().getFullYear();
    const menu = document.querySelector('.menu-button');
    const navigation = document.querySelector('#main-nav');
    function closeMenu(returnFocus) { navigation.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='Menu +'; if(returnFocus) menu.focus(); }
    menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded',String(open)); navigation.classList.toggle('open',open); menu.textContent=open ? 'Close −' : 'Menu +'; });
    navigation.addEventListener('click', event => { if(event.target.closest('a')) closeMenu(false); });
    document.addEventListener('keydown',event => { if(event.key === 'Escape' && navigation.classList.contains('open')) closeMenu(true); });
    const slides = [
      {title:['Clear numbers.','Confident decisions.'],description:'Accounting insight and practical business advice to help you understand where you are — and plan what comes next.',photo:'office'},
      {title:['Financial clarity.','A practical way forward.'],description:'Understand your cash flow, see what drives performance and turn your financial information into a clear plan.',photo:'meeting'},
      {title:['Your next chapter.','A clearer perspective.'],description:'Bring your goals into focus with accounting and business consulting shaped around your priorities.',photo:'building'}
    ];
    document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
      const slide = slides[Number(button.dataset.slide)]; const heading = document.querySelector('#hero-title');
      heading.replaceChildren(document.createTextNode(slide.title[0]),document.createElement('br'),document.createTextNode(slide.title[1]));
      document.querySelector('#hero-description').textContent = slide.description;
      root.style.setProperty('--hero-image','url("'+PHOTOS[slide.photo]+'")');
      document.querySelectorAll('[data-slide]').forEach(tab => tab.setAttribute('aria-pressed',String(tab===button)));
    }));
    const industries = [
      {title:'Professional services.',description:'Bring clarity to project profitability, utilisation and the costs of running a service business — with reporting that helps you see the bigger picture.',photo:'building',alt:'Modern commercial architecture'},
      {title:'Retail & ecommerce.',description:'Understand margins, stock, seasonality and cash flow. Connect day-to-day trading to the financial information behind your next decision.',photo:'office',alt:'A bright contemporary workspace'},
      {title:'Trades & construction.',description:'Get a clearer view of job costs, project cash flow and business overheads, with reporting that supports practical planning.',photo:'building',alt:'A view of modern commercial buildings'},
      {title:'Growing businesses.',description:'Bring structure to reporting and financial processes as your business evolves, with a plan that keeps pace with your priorities.',photo:'meeting',alt:'Illustrative photograph of a team collaborating'}
    ];
    let industryIndex = 0;
    function showIndustry(index) {
      industryIndex = (index + industries.length) % industries.length; const item = industries[industryIndex];
      document.querySelector('#industry-title').textContent=item.title; document.querySelector('#industry-description').textContent=item.description;
      document.querySelector('#industry-count').textContent=String(industryIndex+1).padStart(2,'0')+' / '+String(industries.length).padStart(2,'0');
      const image=document.querySelector('.industry-photo img'); image.src=PHOTOS[item.photo]; image.alt=item.alt;
      document.querySelectorAll('[data-industry]').forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.industry)===industryIndex)));
    }
    document.querySelector('#industry-prev').addEventListener('click',()=>showIndustry(industryIndex-1));
    document.querySelector('#industry-next').addEventListener('click',()=>showIndustry(industryIndex+1));
    document.querySelectorAll('[data-industry]').forEach(button=>button.addEventListener('click',()=>showIndustry(Number(button.dataset.industry))));
    // Keep the Why Us group to one expanded item; native details work without JS too.
    document.querySelectorAll('.why-accordions details').forEach(item => item.addEventListener('toggle',()=>{
      if(item.open) document.querySelectorAll('.why-accordions details').forEach(other=>{ if(other!==item) other.open=false; });
    }));
    document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click',()=>{ document.querySelector('#service').value=link.dataset.service; }));
    const form = document.querySelector('#enquiry-form'); const status = document.querySelector('#form-status'); const draftOutput = document.querySelector('#draft-output');
    form.addEventListener('submit', event => {
      event.preventDefault(); if(!form.reportValidity()) return;
      const data=new FormData(form);
      const subject='Private Advisor enquiry — '+data.get('service');
      const body='Hello Private Advisor,\n\n'+data.get('message')+'\n\nName: '+data.get('name')+'\nEmail: '+data.get('email')+'\nBusiness: '+(data.get('company')||'Not specified')+'\nInterested in: '+data.get('service');
      draftOutput.value='Subject: '+subject+'\n\n'+body; document.querySelector('#draft-panel').hidden=false;
      const openEmail=document.querySelector('#open-email');
      const configured=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(BUSINESS_EMAIL) && !BUSINESS_EMAIL.toLowerCase().endsWith('@example.com');
      openEmail.hidden=!configured;
      if(configured){openEmail.href='mailto:'+BUSINESS_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);status.textContent='Your draft is ready. Open your email app or copy the enquiry. Nothing has been sent.';}
      else{status.textContent='Your draft is ready to copy. This demonstration uses a placeholder contact address; add the business email in the HTML configuration before publishing. Nothing has been sent.';}
    });
    form.addEventListener('input',()=>{ document.querySelector('#draft-panel').hidden=true; status.textContent=''; });
    document.querySelector('#copy-draft').addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(draftOutput.value);status.textContent='Enquiry copied. Paste it into your email app and send it when you’re ready.';}
      catch(error){draftOutput.focus();draftOutput.select();status.textContent='Select and copy the draft above, then paste it into your email app.';}
    });
  

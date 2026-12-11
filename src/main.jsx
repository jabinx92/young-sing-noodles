import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Menu,X,Factory,MapPin,PackageCheck,Wheat,Truck,Languages,ShieldCheck} from 'lucide-react';
import {LazyMotion,domAnimation,m} from 'motion/react';
import './styles.css';

const MAP='https://www.google.com/maps/search/?api=1&query=316+Lincoln+Road+Addington+Christchurch';
const spring={type:'spring',stiffness:420,damping:28};

function Button({children,variant='primary',compact=false,...props}){
 return <m.a
  className={`button button--${variant}${compact?' button--compact':''}`}
  whileHover={{y:-2}}
  whileTap={{y:1,scale:.98}}
  transition={spring}
  {...props}
 >{children}</m.a>
}

const copy={
 en:{
  factory:'NOODLE FACTORY · CHRISTCHURCH',nav:['Capabilities','Company','Contact'],wholesale:'Wholesale enquiries',
  heroLabel:'CHRISTCHURCH NOODLE MANUFACTURER',heroA:'Made for',heroB:'New Zealand kitchens.',heroText:'Fresh noodles manufactured in Christchurch for food-service, retail and wholesale partners.',talk:'Talk wholesale',explore:'Explore capabilities',verified:'Registered NZ company',established:'Established 2007',
  quick:[['Noodle manufacturing','Made in Christchurch'],['Trade supply','Food-service & retail conversations'],['Built for business','Discuss pack sizes and volumes']],
  introLabel:'FROM FLOUR TO FINISHED NOODLES',introTitle:<>A dependable supply<br/>starts at the factory.</>,introText:'Young Sing Noodles is a Christchurch noodle-making company. This concept site gives buyers a clear place to start a conversation about noodle styles, specifications, volumes and supply.',
  process:[['Your noodle','Start with the cut, texture and cooking result your kitchen or product needs.'],['Your volume','Discuss the quantity, frequency and production requirements that suit your business.'],['Your format','Confirm practical pack sizes, labelling and handling requirements before supply begins.']],
  productLabel:'SUPPLY THAT FITS THE KITCHEN',productTitle:'Tell us what you’re making.',productText:'Restaurants, caterers, retailers and food producers all work differently. The best starting point is a simple conversation about your product and how noodles need to perform in it.',requirements:['Desired noodle style and cut','Cooking method and finished texture','Pack size and expected volume','Delivery or collection requirements'],conversation:'Start a product conversation',
  companyLabel:'THE COMPANY',companyTitle:<>Christchurch roots.<br/>A long-term view.</>,companyText:'Young Sing Noodles Co Limited has been part of Christchurch’s business community since 2007. The public company record confirms the business is a registered New Zealand limited company.',facts:[['Legal name','Young Sing Noodles Co Limited'],['Company number','1902033'],['NZBN','9429033652405'],['Company type','NZ Limited Company'],['Status','Registered'],['Incorporated','22 January 2007']],recordNote:'Company details sourced from the New Zealand Companies Register.',
  contactLabel:'WHOLESALE ENQUIRIES',contactTitle:'Let’s make the right noodle for the job.',contactText:'Tell Young Sing about your business, the product you need and your expected volume. Contact details and the final enquiry route should be confirmed with the company before this concept goes live publicly.',factoryListing:'FACTORY LISTING',address:'Addington, Christchurch 8024',
  companyNo:'New Zealand company number 1902033',footerNav:['Capabilities','Company','Enquiries'],note:'Website concept based on public company and directory information. Product range, certifications, contact details and supply capabilities must be confirmed with Young Sing before public launch.',imageAlt:'Fresh noodles moving through a commercial noodle cutting machine'
 },
 zh:{
  factory:'面条工厂 · 基督城',nav:['生产服务','公司信息','联系我们'],wholesale:'批发咨询',
  heroLabel:'基督城面条生产商',heroA:'为',heroB:'新西兰厨房而制',heroText:'基督城本地生产鲜面，为餐饮、零售和批发客户提供供应服务。',talk:'洽谈批发',explore:'了解生产服务',verified:'新西兰注册公司',established:'成立于 2007 年',
  quick:[['面条生产','基督城制造'],['商业供应','欢迎餐饮与零售客户咨询'],['专为商业客户','可洽谈包装规格与订购量']],
  introLabel:'从面粉到成品面条',introTitle:<>可靠供应，<br/>从工厂开始。</>,introText:'Young Sing Noodles 是一家位于基督城的面条生产企业。欢迎买家联系我们，洽谈面条种类、规格、订购量及供应需求。',
  process:[['您的面条需求','从面条粗细、口感及烹饪效果开始，说明您的厨房或产品需求。'],['您的订购量','洽谈适合您业务的订购数量、供货频率和生产要求。'],['您的包装规格','供货前确认包装规格、标签及储运要求。']],
  productLabel:'适合您厨房的供应方案',productTitle:'告诉我们您要制作什么',productText:'餐厅、餐饮服务商、零售商和食品生产商的需求各不相同。最好的开始，是告诉我们您的产品以及面条需要达到的烹饪效果。',requirements:['面条种类与粗细','烹饪方式与成品口感','包装规格与预计订购量','配送或自提要求'],conversation:'开始洽谈产品需求',
  companyLabel:'公司信息',companyTitle:<>扎根基督城，<br/>着眼长远发展。</>,companyText:'Young Sing Noodles Co Limited 自 2007 年起扎根基督城。公开公司记录确认其为一家已注册的新西兰有限公司。',facts:[['法定名称','Young Sing Noodles Co Limited'],['公司编号','1902033'],['新西兰商业号码','9429033652405'],['公司类型','新西兰有限公司'],['公司状态','已注册'],['成立日期','2007年1月22日']],recordNote:'公司信息来源于新西兰公司注册处。',
  contactLabel:'批发咨询',contactTitle:'一起找到适合您需求的面条',contactText:'请告诉 Young Sing 您的业务类型、所需产品和预计订购量。本网站公开上线前，请向公司确认最终联系方式及咨询渠道。',factoryListing:'工厂名录地址',address:'Addington, Christchurch 8024',
  companyNo:'新西兰公司编号 1902033',footerNav:['生产服务','公司信息','业务咨询'],note:'本网站概念内容依据公开的公司及商业名录信息制作。正式发布前，请向 Young Sing 确认产品范围、认证、联系方式及供应能力。',imageAlt:'鲜面通过商用面条切割设备进行生产'
 }
};

function App(){
 const[open,setOpen]=useState(false);
 const[lang,setLang]=useState(()=>localStorage.getItem('ys-language')==='zh'?'zh':'en');
 const t=copy[lang];
 useEffect(()=>{localStorage.setItem('ys-language',lang);document.documentElement.lang=lang==='zh'?'zh-Hans':'en'},[lang]);
 const toggle=()=>setLang(lang==='en'?'zh':'en');
 return <div>
 <header className="nav"><a className="brand" href="#top"><span className="brand-mark">YS</span><span>YOUNG SING<small>{t.factory}</small></span></a><nav className={open?'links show':'links'}><a href="#capabilities" onClick={()=>setOpen(false)}>{t.nav[0]}</a><a href="#company" onClick={()=>setOpen(false)}>{t.nav[1]}</a><a href="#contact" onClick={()=>setOpen(false)}>{t.nav[2]}</a><m.button className="language" onClick={toggle} whileTap={{scale:.96}} aria-label={lang==='en'?'切换到简体中文':'Switch to English'}><Languages/>{lang==='en'?'简体中文':'English'}</m.button><Button compact href="#contact" onClick={()=>setOpen(false)}>{t.wholesale}</Button></nav><button className="menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></header>
 <main id="top"><section className="hero"><img src="/factory-noodles.png" alt={t.imageAlt}/><div className="hero-shade"/><div className="hero-copy"><div className="company-badge"><ShieldCheck/><span>{t.verified}</span><i/>{t.established}</div><p className="eyebrow">{t.heroLabel}</p><h1>{t.heroA}<br/><em>{t.heroB}</em></h1><p>{t.heroText}</p><div className="actions"><Button href="#contact"><Factory/>{t.talk}</Button><Button variant="ghost" href="#capabilities">{t.explore}</Button></div></div><div className="quick">{[[Wheat,...t.quick[0]],[PackageCheck,...t.quick[1]],[Truck,...t.quick[2]]].map(([Icon,title,sub])=><div key={title}><Icon/><span><b>{title}</b><small>{sub}</small></span></div>)}</div></section>
 <section className="intro" id="capabilities"><div><p className="eyebrow red">{t.introLabel}</p><h2>{t.introTitle}</h2></div><p>{t.introText}</p></section>
 <section className="process">{[[Wheat,...t.process[0]],[Factory,...t.process[1]],[PackageCheck,...t.process[2]]].map(([Icon,title,text])=><m.article key={title} whileHover={{y:-7}} transition={spring}><Icon/><h3>{title}</h3><p>{text}</p></m.article>)}</section>
 <section className="products"><div className="product-photo"></div><div className="product-copy"><p className="eyebrow red">{t.productLabel}</p><h2>{t.productTitle}</h2><p>{t.productText}</p><ul>{t.requirements.map(x=><li key={x}>{x}</li>)}</ul><Button variant="text" href="#contact">{t.conversation}</Button></div></section>
 <section className="company" id="company"><div className="company-heading"><p className="eyebrow">{t.companyLabel}</p><h2>{t.companyTitle}</h2><p>{t.companyText}</p></div><div className="company-facts"><dl>{t.facts.map(([term,value])=><div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl><small className="record-note"><ShieldCheck/>{t.recordNote}</small></div></section>
 <section className="contact" id="contact"><div><p className="eyebrow red">{t.contactLabel}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><m.a className="contact-card" href={MAP} target="_blank" rel="noreferrer" whileHover={{y:-6,x:-3}} whileTap={{scale:.99}} transition={spring}><MapPin/><span><small>{t.factoryListing}</small><b>316 Lincoln Road</b>{t.address}</span></m.a></section></main>
 <footer><div className="brand"><span className="brand-mark">YS</span><span>YOUNG SING<small>{t.factory}</small></span></div><p>{t.companyNo}</p><div><a href="#capabilities">{t.footerNav[0]}</a><a href="#company">{t.footerNav[1]}</a><a href="#contact">{t.footerNav[2]}</a></div><small>{t.note}</small></footer>
 </div>
}
createRoot(document.getElementById('root')).render(<LazyMotion features={domAnimation} strict><App/></LazyMotion>);

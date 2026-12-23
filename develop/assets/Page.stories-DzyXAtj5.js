import{i as e}from"./preload-helper-BdFrVu1K.js";import{t}from"./jsx-runtime-f3rHp9ZU.js";import{M as n,m as r,t as i,v as a}from"./typography-CxW4gnhG.js";import{a as o,i as s,n as c,t as l}from"./footer-DWGJMKqE.js";import{i as u,r as d}from"./user-menu-NXXcsz8I.js";import{n as f,t as p}from"./page-CmYKI3Sy.js";import{a as m,i as h,n as g,r as _,t as v}from"./layoutStoryData-D7ew6PZp.js";import{n as y,t as b}from"./PageNavbarActions-BMH5Oshc.js";var x,S,C,w,T,E;e((()=>{o(),i(),c(),f(),u(),h(),y(),x=t(),S={title:`Layout/Page`,component:p,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:"Wraps the main content of a page with the common page spacing. Use `PageContainer` for full-bleed sections whose content must stay aligned with the page."}}},args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(n,{children:`Page title`}),(0,x.jsx)(a,{children:`Every page shares the same gutters and vertical spacing.`}),(0,x.jsx)(r,{children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.`})]})},argTypes:{children:{control:!1},navbarOffset:{control:`boolean`,description:"Adds top spacing for a `fixed` PageNavbar so the content starts below it."}}},C={},w={args:{navbarOffset:!0},render:e=>(0,x.jsxs)(`div`,{className:`flex min-h-screen flex-col`,children:[(0,x.jsx)(d,{className:`fixed`,appName:`Training`,sections:m,actions:(0,x.jsx)(b,{})}),(0,x.jsx)(p,{...e})]})},T={render:e=>(0,x.jsxs)(`div`,{className:`flex min-h-screen flex-col`,children:[(0,x.jsx)(d,{appName:`Training`,sections:m,actions:(0,x.jsx)(b,{})}),(0,x.jsx)(p,{...e}),(0,x.jsx)(`section`,{className:`bg-atmos-700 dark:bg-fuselage-900 py-12`,children:(0,x.jsx)(s,{children:(0,x.jsx)(r,{className:`text-white`,children:"Full-bleed section aligned with the page through `PageContainer`."})})}),(0,x.jsx)(l,{title:`Training`,description:v,sections:_,legalLinks:g})]})},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{} satisfies Story`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    navbarOffset: true
  },
  render: args => <div className="flex min-h-screen flex-col">
      <PageNavbar className="fixed" appName="Training" sections={navbarSections} actions={<PageNavbarActions />} />
      <Page {...args} />
    </div>
} satisfies Story`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <div className="flex min-h-screen flex-col">
      <PageNavbar appName="Training" sections={navbarSections} actions={<PageNavbarActions />} />
      <Page {...args} />
      <section className="bg-atmos-700 dark:bg-fuselage-900 py-12">
        <PageContainer>
          <P className="text-white">
            Full-bleed section aligned with the page through \`PageContainer\`.
          </P>
        </PageContainer>
      </section>
      <Footer title="Training" description={footerDescription} sections={footerSections} legalLinks={footerLegalLinks} />
    </div>
} satisfies Story`,...T.parameters?.docs?.source}}},E=[`Default`,`WithFixedNavbar`,`FullLayout`]}))();export{C as Default,T as FullLayout,w as WithFixedNavbar,E as __namedExportsOrder,S as default};
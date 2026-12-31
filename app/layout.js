import "./globals.css";
export const metadata={title:"Divine Reconciliation Faith MIN. — Revolution By Revelation",description:"Divine Reconciliation Faith MIN., No 9 Umusedeli, Kwale, Delta State. Wednesday Faith Clinic 5pm, Friday Bible Study 5pm, Sunday Service 9am. 2027: My Year of Open Doors.",icons:{icon:"/logo.svg"}};
const themeInit=`try{var t=localStorage.getItem("drfm-theme");if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}`;
export default function RootLayout({children}){
  return <html lang="en" suppressHydrationWarning><body>
    <script dangerouslySetInnerHTML={{__html:themeInit}}/>
    {children}</body></html>;
}

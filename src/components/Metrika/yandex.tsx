import Script from "next/script";

export const YandexMetrika = () => {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <>
      <Script
        type="text/javascript"
        strategy="afterInteractive"
        id="yandex-metrika"
      >
        {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
        (window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=115110842", "ym");

      ym(115110842, "init", {
        ssr:true, webvisor:true, 
        clickmap:true, referrer: 
        document.referrer, 
        url: location.href, 
        accurateTrackBounce:true, 
        trackLinks:true})`}
      </Script>
      <noscript>
        <div>
          <img
            src={`https://mc.yandex.ru/watch/115110842`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
};

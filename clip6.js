/* أغنية «كل سنة» — مشغّل زي باقي الأغاني + كلمات بتتحرك مع الصوت. */
(function () {
  var LY = [[4,"كل سنة حياتك أحلى"],[5,"كل عام أمنت عليك"],[10,"ما أنفكر بروحي أبد"],[11,"كل لحظة أفتكرك بيها"],[17,"بكون الله هاي السنة"],[19,"نجمع أنت وأنا"],[27,"صرت أدعي بكل وقت"],[29,"ربي اللي يخليك"],[37,"كل سنة تبقه إلي"],[39,"كل عام أظل أنا إلك"],[41,"أنت حبيب الروح"],[43,"مثل الهوى حتاجك"],[45,"أنت حبيب الروح"],[47,"مثل الهوى حتاجك"],[49,"ما ريد غيرك حب"],[51,"وحدك تنزل بالقلب"],[54,"ما ريد غيرك حب"],[56,"وحدك تنزل بالقلب"],[58,"من كثر حيالك"],[61,"اتنى عمري انطيك"],[63,"من كثر حيالك"],[66,"اتنى عمري انطيك"]];

  function fill(box, a) {
    if (box.children.length === LY.length) return;
    box.innerHTML = "";
    LY.forEach(function (it) {
      var d = document.createElement("div");
      d.textContent = it[1];
      d.addEventListener("click", function () {
        try {
          a.currentTime = it[0] + 0.05;
          if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
        } catch (e) {}
      });
      box.appendChild(d);
    });
  }

  var bound = null, cur = -1;
  function tick() {
    var a = document.getElementById("clip6Audio"), box = document.getElementById("clip6Lyr");
    if (!a || !box) return;
    fill(box, a);
    if (bound !== a && window.initClipCard) {
      window.initClipCard({ audio: "clip6Audio", play: "clip6Play", fill: "clip6Fill", bar: "clip6Bar", stat: "clip6Stat" });
      bound = a; cur = -2;
    }
    var t = a.currentTime || 0, i = -1, k;
    for (k = 0; k < LY.length; k++) { if (t >= LY[k][0]) i = k; else break; }
    if (i === cur) return;
    cur = i;
    for (k = 0; k < box.children.length; k++) {
      box.children[k].className = (k === i) ? "on" : (k < i ? "past" : "");
    }
    if (i >= 0 && box.children[i] && box.scrollHeight > box.clientHeight) {
      var el = box.children[i];
      box.scrollTop = el.offsetTop - box.clientHeight / 2 + el.offsetHeight / 2;
    }
  }
  setInterval(tick, 250);
})();

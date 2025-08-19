const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
const fromto = document.querySelectorAll(".Form-To select");
const from = document.querySelector(".from select");
const to = document.querySelector(".to select");
const btn = document.querySelector("form button");
const msg = document.querySelector(".msg");
for (let select of fromto) {
    for (let curcode in countryList) {
        let newoption = document.createElement("option");
        newoption.innerText = curcode;
        newoption.value = curcode;
        if (select.name === "from" && curcode == "USD") {
            newoption.selected = "selected";
        }
        else if (select.name === "to" && curcode == "BDT") {
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change", (evnt) => {
        updateFlag(evnt.target);
    })
}
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};
btn.addEventListener("click", (evn) => {
    evn.preventDefault();
    upexchange();
})
const upexchange = async () => {
    const amnt = document.querySelector(".Amount input");
    if (amnt.value < 0) {
        amnt.value = 1;
    }
    const URL = `${BASE_URL}/${from.value.toLowerCase()}/${to.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[toCurr.value.toLowerCase()];
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}
window.addEventListener("load", () => {
    upexchange();
});
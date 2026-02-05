let elModalWrapper = document.querySelector(".modal-wrapper")
let elModalInner = document.querySelector(".modal-inner")

function handleMenuBtnClick(){
    elModalWrapper.classList.remove("scale-0");
    elModalWrapper.classList.remove("right- [-100%]");
    elModalWrapper.classList.add("right-0");
}
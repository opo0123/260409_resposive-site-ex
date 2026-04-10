window.addEventListener("load", () => {
  // 햄버거 메뉴
  const hamburger = document.querySelector("#hamburger");
  const mobileMenu = document.querySelector("#mobile-menu");
  const overlay = document.querySelector("#overlay");

  // 햄버거 클릭 시 메뉴 나오게
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.add("active"); // 메뉴 나오기
    overlay.classList.add("active"); // 배경 추가
    hamburger.classList.add("active"); // 햄버거 -> X
  });
  // 오버레이 클릭 시 메뉴 없어지게
  overlay.addEventListener("click", () => {
    mobileMenu.classList.remove("active"); // 메뉴 없애기
    hamburger.classList.remove("active"); // X -> 햄버거
    overlay.classList.remove("active"); // 배경 빼기
  });
  // 모바일메뉴 클릭 시 메뉴 없어지게
  mobileMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active"); // 메뉴 없애기
    hamburger.classList.remove("active"); // X -> 햄버거
    overlay.classList.remove("active"); // 배경 빼기
  });
});

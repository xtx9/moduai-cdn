/* 파일명: public/apps/hwp/studio/safety-layer.js */
/* 목적: "안전한 사용" 메뉴 클릭 시 안내 레이어를 열고 닫는다. 스튜디오 번들에 없는 커맨드이므로
        번들의 메뉴 이벤트를 가로채지 않도록 캡처 단계에서 전파를 멈춘다. */

(function () {
  'use strict';

  var trigger = document.querySelector('[data-safety-open]');
  var layer = document.getElementById('safety-layer');
  if (!trigger || !layer) return;

  var closeButtons = layer.querySelectorAll('[data-safety-close]');
  var lastFocused = null;

  /** 레이어 열기 — 이전 포커스를 기억하고 닫기 버튼으로 포커스를 옮긴다. */
  function openLayer() {
    if (!layer.hidden) return;
    lastFocused = document.activeElement;
    layer.hidden = false;
    var close = layer.querySelector('.safety-layer__close');
    if (close) close.focus();
  }

  /** 레이어 닫기 — 메뉴 항목으로 포커스를 돌려준다. */
  function closeLayer() {
    if (layer.hidden) return;
    layer.hidden = true;
    // 마우스 클릭이면 mousedown preventDefault 때문에 이전 포커스가 body일 수 있다.
    // 이 경우에도 키보드 사용자가 위치를 잃지 않도록 트리거로 명시적으로 되돌린다.
    var target = lastFocused && lastFocused !== document.body && lastFocused.focus
      ? lastFocused
      : trigger;
    target.focus();
  }

  // 번들은 .menu-title의 mousedown/mouseenter로 메뉴를 연다. 이 메뉴는 드롭다운이 없으므로
  // 캡처 단계에서 전파를 막아 번들의 open 상태가 남지 않게 하고, 곧바로 레이어를 연다.
  trigger.addEventListener('mousedown', function (event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    openLayer();
  }, true);

  trigger.addEventListener('mouseenter', function (event) {
    event.stopImmediatePropagation();
  }, true);

  // 마우스 클릭·키보드(Enter/Space) 모두 같은 경로로 처리한다.
  trigger.addEventListener('click', function (event) {
    event.stopPropagation();
    openLayer();
  });

  trigger.addEventListener('keydown', function (event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    openLayer();
  }, true);

  for (var i = 0; i < closeButtons.length; i += 1) {
    closeButtons[i].addEventListener('click', closeLayer);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !layer.hidden) {
      event.stopImmediatePropagation();
      closeLayer();
    }
  }, true);
})();

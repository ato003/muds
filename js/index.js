$(document).ready(function () {

  // 기존 메뉴 동작
  $(".menu").click(function () {
    $(".menu_wrap").animate({ "right": "0" }, "fast");
  });

  $(".close").click(function () {
    $(".menu_wrap").animate({ "right": "-100%" }, "fast");
  });

  $(".m_gnb > li").click(function () {
    $(".m_gnb > li").css("color", "");
    $(this).css("color", "#4a7c59");
    $(this).children("ul").slideToggle();
  });

  $('.m_gnb > li > a, #gnb ul li a, .totop').click(function (e) {
    $.scrollTo(this.hash || 0, 1500);
    e.preventDefault();
  });

  $(window).scroll(function () {
    let w_height = $(this).height();
    let sc_num = $(this).scrollTop();
    if (sc_num > w_height) {
      $(".totop").fadeIn(400);
    } else {
      $(".totop").fadeOut(400);
    }
  });


  // 상품 탭 메뉴
  $('.tab_btn').click(function () {
    var category = $(this).data('category');
    $('.tab_btn').removeClass('active');
    $(this).addClass('active');
    if (category === 'all') {
      $('.product_item a').show();
    } else {
      $('.product_item a').hide();
      $('.product_item a.' + category).show();
    }
  });


  // MUSEUM 탭 + 데이터
  let data = {};

  $.getJSON('./json/museum-items.json', function (json) {
    data = json;

    // 초기 로딩
    renderItems('museum1');

    // 탭 클릭 이벤트는 여기서 등록
    $('.tab_museum').on('click', function () {
      $('.tab_museum').removeClass('active');
      $(this).addClass('active');
      const target = $(this).data('target');
      renderItems(target);
    });
  });

  function renderItems(museumKey) {
    const items = data[museumKey];
    if (!items) return;

    const html = items.map(item => `
      <a href="#">
        <figure>
          <img src="images/${item.img}" alt="${item.title}">
          <figcaption>
            <span class="museum-name">${item.name}</span>
            <span>${item.title}</span>
            <span class="product-desc">${item.desc}</span>
            <span class="product-price">${item.price}</span>
          </figcaption>
        </figure>
      </a>
    `).join('');

    $('.museum-contents').html(html);
  }

  $(function () {
    const $tabs = $('.museum-tabs');
    const $tabButtons = $('.tab_museum');
    const tabCount = $tabButtons.length;
    const tabsPerPage = 5; // 한 화면에 보이는 개수
    const moveCount = 2; // 클릭당 이동 개수

    let currentIndex = 0;

    function updateTabsPosition() {
      const tabWidth = $tabButtons.outerWidth(true); // padding + margin 포함
      const moveX = -(currentIndex * tabWidth);
      $tabs.css('transform', `translateX(${moveX}px)`);
    }

    $('.right-arrow').click(function () {
      if (currentIndex + tabsPerPage < tabCount) {
        currentIndex += moveCount;

        // 마지막 범위 초과 방지
        if (currentIndex + tabsPerPage > tabCount) {
          currentIndex = tabCount - tabsPerPage;
        }

        updateTabsPosition();
      }
    });

    $('.left-arrow').click(function () {
      if (currentIndex > 0) {
        currentIndex -= moveCount;

        if (currentIndex < 0) currentIndex = 0;

        updateTabsPosition();
      }
    });
  });

  // 이벤트 기획전 
  // 초기 셋팅 - #login1 보여주고 login2 숨김
  $('#event1').show();
  $('#event2').hide();

  // 슬라이더 위치 초기화 (처음은 왼쪽)
  const $slider = $('.event_slider');
  $slider.css('left', '0%');
  
  $('.event_tab a').click(function (e) {
    e.preventDefault();

    $('.event_tab a').removeClass('selected');
    $(this).addClass('selected');

    const target = $(this).attr('href');

    // 슬라이더 위치 변경
    const index = $(this).parent().index(); // 0 or 1
    $slider.css('left', (index * 50) + '%'); // 0% 또는 50%

    // 페이드 아웃 / 인 효과
    $('#evnet_wrap > div:visible').fadeOut(200, function () {
      $(target).fadeIn(200, function () {
        $(target).find('input:first').focus();
      });
    });
  });

});

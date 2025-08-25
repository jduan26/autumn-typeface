/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log("hi");



$(document).ready(function(){
  
  $('.reset').click(function(){
    location.reload();
  })
  
  $('#prompt').fadeIn(300);
  
  $('#prompt').mousemove(function(){
    $('#prompt').fadeOut(800);
    $('.navButton').css({"opacity":"100%"});
    $('.nav > p').animate({"opacity":"100%"}, 800);
    $('#downArrow').animate({"opacity":"100%"}, 800);
    $(this).removeClass("navItem");
  })
  
//   $('.navItem').mouseover(function(){
//     // if ($(this).hasClass("navButton")){
//     //   $(this).css({"opacity":"100%"});
//     // } else {
//     //   $('.nav > p').animate({"opacity":"100%"}, 800);
//     //   $('#downArrow').animate({"opacity":"100%"}, 800);
//     // }
//   })

  var pushMode = false;
  $('#pushLetter').click(function(){
    $(function () {
      if (pushMode == false){
        // you can also wrap the elements when creating them.
        $('.letter').bind('mouseover', beginEvade2);
        $('.letter').bind('mouseout', endEvade2);
        $("body").css({"cursor":"grab"});
        $('#pushLetter p').text("Turn Off Push");
        pushMode = true;
      }
      else{
        $('.letter').unbind('mouseover', beginEvade2);
        $('.letter').unbind('mouseout', endEvade2);
        $("body").css({"cursor":"inherit"});
        $('#pushLetter p').text("Push The Letters!");
        pushMode = false;
      }
    });
  })
  
  $('.clear').click(function(){
    $('.strayLeaf').each(function(index){
      $(this).delay(Math.random()*800).fadeOut(200);
    })
    $('#title .leaf polygon').each(function(){
      var redVar = (Math.random() * 255);
      var Red = "rgb(242," + redVar + ",53)";
      $(this).css({"fill": Red });
    })
  })
  
  $('#typeface').click(function(){
    $('#title').fadeOut(300);
    $('#allLetters').delay(300).fadeIn(500).css({"display":"flex"});
    $('.nav').delay(300).fadeIn(800);
    $('#allLetters .letter .leaf polygon').delay(500).each(function(index){
      var redVar = (Math.random() * 255);
      var Red = "rgb(242," + redVar + ",53)";
      $(this).css({"fill": Red });
      $(this).delay(Math.random()*1000).show('puff');  
    })
  })
  
  $('#backTitle').click(function(){
    $('.nav').fadeOut(300);
    $('#allLetters').fadeOut(300);
    $('#allLetters .letter .leaf polygon').fadeOut(300);
    $('#title').delay(300).fadeIn(500);
  })
  
  // $('#downArrow').
  
  
  // var dragMode = false;
  // $('#dragLetter').click(function(){
  //   if (dragMode == false){
  //     $('.letter').addClass('dragLeaf');
  //     $('#dragLetter p').text("Turn Off Drag");
  //     $(function(){
  //       $('.dragLeaf').draggable();
  //     });
  //     dragMode = true;
  //   }
  //   else {
  //     $('.letter').removeClass('dragLeaf ui-draggable ui-draggable-handle');
  //     $('#dragLetter p').text("Drag Them Around");
  //     dragMode = false;
  //   }
  // })
  // $(function(){
  //   $('.letter').draggable();
  // });
  
  for(var i = 1; i < 200; i++)
    {
      var lPos = (Math.random() * $('#title').width() - 50);
      var tPos = (Math.random() * $('#title').height() - 50);
      var rotate = (Math.random() * 360);
      //var scale = (Math.random() * 1.0) + 1.0;
      $("#title").append(
        "<div class='strayLeafContain' style='left:"
        + lPos + "px;top:"
        + tPos + "px;'> <svg height='156' width='58' class='strayLeaf' style='transform:rotate(" 
        + rotate + "deg) scale(1.5);'> <polygon points='28.65,0 58,143.2 0,156' style='fill:black'/> </svg> </div>");
    }
  
  $('.strayLeaf polygon').each(function(index){
    var redVar = (Math.random() * 255);
    var Red = "rgb(242," + redVar + ",53)";
    $(this).css({"fill": Red });
    $(this).delay(100 + Math.random()*1000).show('puff');
    $(function () {
        // you can also wrap the elements when creating them.
        $('.strayLeafContain').bind('mouseover', beginEvade);
        $('.strayLeafContain').bind('mouseout', endEvade);
    });
  })  
    
  $('#title .letter .leaf polygon').each(function(index){
    // console.log(index);
    // var Ptop = Math.random() * 100, Pleft = Math.random() * 100, 
    //     Zrot = Math.random() * 360;
    var redVar = (Math.random() * 255);
    //242/255, random(), 53/255
    var Red = "rgb(242," + redVar + ",53)";
    $(this).css({"fill": "#ebcb9e"});
    $(this).delay(200 + Math.random()*1000).show('puff');    
  })
  
  $('#allLetters .leaf polygon').mouseover(function(){
    var redVar = (Math.random() * 255);
    var Red = "rgb(242," + redVar + ",53)";
    $(this).css({"fill": Red });
  })
  
  // $('.leaf polygon').each(function(index){
  //     var redVar = (Math.random() * 255);
  //     //242/255, random(), 53/255
  //     var Red = "rgb(242," + redVar + ",53)";
  //     $(this).css({"fill": Red }); 
  // })
  
});

$('#allLetters').on('show', function(){
  
})

// $(document).on('scroll', function() {
//   if ($(this).scrollTop() == 0){
//     $('#downArrow').fadeIn(300);
//     $('#downArrow').css({"display":"initial"});
//   }
//   if ($(this).scrollTop() > 500) {
//     $('#allLetters .letter .leaf polygon').each(function(index){
//       var redVar = (Math.random() * 255);
//       var Red = "rgb(242," + redVar + ",53)";
//       $(this).css({"fill": Red });
//       $(this).delay(Math.random()*1000).show('puff');  
//     })
//     $('#downArrow').fadeOut(300); 
//     $('#downArrow').css({"display":"none"});
//   }
  
// })

//https://stackoverflow.com/questions/10058308/repel-objects-when-mouse-is-near
Math.Vector = function (x,y) {
    this.x = x;
    this.y = y;
}
Math.Vector.prototype = {
    clone: function () {
        return new Math.Vector(this.x, this.y);
    },
    negate: function () {
        this.x = -this.x;
        this.y = -this.y;
        return this;
    },
    neg: function () {
        return this.clone().negate();
    },
    addeq: function (v) {
        this.x += v.x;
        this.y += v.y;
        return this;
    },
    subeq: function (v) {
        return this.addeq(v.neg());
    },
    add: function (v) {
        return this.clone().addeq(v);
    },
    sub: function (v) {
        return this.clone().subeq(v);
    },
    multeq: function (c) {
        this.x *= c;
        this.y *= c;
        return this;
    },
    diveq: function (c) {
        this.x /= c;
        this.y /= c;
        return this;
    },
    mult: function (c) {
        return this.clone().multeq(c);
    },
    div: function (c) {
        return this.clone().diveq(c);
    },

    dot: function (v) {
        return this.x * v.x + this.y * v.y;
    },
    length: function () {
        return Math.sqrt(this.dot(this));
    },
    normal: function () {
        return this.clone().diveq(this.length());
    }
}

function evade(evt) {
    var $this = $(this),
        corner = $this.offset(),
        center = {x: corner.left + $this.outerWidth() / 2, y: corner.top + $this.outerHeight() / 2},
        dist = new Math.Vector(center.x - evt.pageX, center.y - evt.pageY),
        closest = $this.outerWidth() * 1.5;

    // proximity test
    if (dist.length() >= closest) {
        return;
    }

    // calculate new position
    var delta = dist.normal().multeq(closest).sub(dist),
        newCorner = {left: corner.left + delta.x, top: corner.top + delta.y};

    // bounds check
    var padding = parseInt($this.css('padding-left'));
    if (newCorner.left < -padding) {
        newCorner.left = -padding;
    } else if (newCorner.left + $this.outerWidth() - padding > $(document).width()) {
        newCorner.left = $(document).width() - $this.outerWidth() + padding;
    }
    if (newCorner.top < -padding) {
        newCorner.top = -padding;
    } else if (newCorner.top + $this.outerHeight() - padding > $(document).height()) {
        newCorner.top = $(document).height() - $this.outerHeight() + padding;
    }

    // move bumper
    $this.offset(newCorner);
}

function evade2(evt) {
    var $this = $(this),
        corner = $this.offset(),
        center = {x: corner.left + $this.outerWidth() / 2, y: corner.top + $this.outerHeight() / 2},
        dist = new Math.Vector(center.x - evt.pageX, center.y - evt.pageY),
        closest = $this.outerWidth() * 0.5;

    // proximity test
    if (dist.length() >= closest) {
        return;
    }

    // calculate new position
    var delta = dist.normal().multeq(closest).sub(dist),
        newCorner = {left: corner.left + delta.x, top: corner.top + delta.y};

    // bounds check
    var padding = parseInt($this.css('padding-left'));
    if (newCorner.left < -padding) {
        newCorner.left = -padding;
    } else if (newCorner.left + $this.outerWidth() - padding > $(document).width()) {
        newCorner.left = $(document).width() - $this.outerWidth() + padding;
    }
    if (newCorner.top < -padding) {
        newCorner.top = -padding;
    } else if (newCorner.top + $this.outerHeight() - padding > $(document).height()) {
        newCorner.top = $(document).height() - $this.outerHeight() + padding;
    }

    // move bumper
    $this.offset(newCorner);
}

function beginEvade() {$(this).bind('mousemove', evade);}

function endEvade() {$(this).unbind('mousemove', evade);}

function beginEvade2() {$(this).bind('mousemove', evade2);}

function endEvade2() {$(this).unbind('mousemove', evade2);}

$(function () {
    // you can also wrap the elements when creating them.
    $('.notLeaf').bind('mouseover', beginEvade);
    $('.notLeaf').bind('mouseout', endEvade);
});
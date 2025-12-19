$(document).ready(function(){

$("#header").css("text-align","center");
$("li").css("margin","5px");

$("li:even").css("color","blue");

$(".featured").addClass("highlight");

$("#alumniList li").hover(
  function(){
    $(this).css("background","#f2f2f2");
  },
  function(){
    $(this).css("background","");
  }
);

$(".gallery img").on("click", function(){
  let src = $(this).attr("src");
  $("#modalImage").attr("src", src);
  $("#myModal").fadeIn();
});

$(".close").on("click", function(){
  $("#myModal").fadeOut();
});

$(window).on("click", function(event){
  if(event.target.id === "myModal"){
    $("#myModal").fadeOut();
  }
});

});
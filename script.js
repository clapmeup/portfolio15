function changeImage() {
    document.getElementById("schoolpic").src="https://content3.jdmagicbox.com/comp/thiruvananthapuram/e5/0471px471.x471.110112112323.r8e5/catalogue/army-public-school-thirumala-thiruvananthapuram-cbse-schools-sjb7t54grp.jpg";
}
function changeBackground(){
    document.getElementById("body").style.backgroundImage="linear-gradient(to bottom, lightred, lightorange, lightyellow, lightorange, lightred)";
}
$(document).ready(function(){
    $('[data-target="#myModal"]').click(function(){
        $('#myModal').modal('show');
    });
});
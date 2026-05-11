function changeImage()
{
	if (document.getElementById("menu-mobile").checked)
	{
		document.getElementById("menu-ico").src = "images/menu-ico.jpg";
	}
	else{
		document.getElementById("menu-ico").src = "images/menu-ico-x.jpg";
	}
}
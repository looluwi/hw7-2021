//AI usage notice: All the code is written by me, and none of it is AI generated.
// I referenced Claude and Google's AI Overview to help with debugging tips
//as I was getting started with my code. I became more comfortable with coding in JavaScript
//overtime and utilized sources like W3Schools to help me understand how to select elements
//in HTML. I also utilized Claude and Google's AI Overview as reference as I went along with the homework
//and ran into bugs. I first searched online and referenced sources like W3Schools, Inspect Element, and Stack Overflow,
//but then I would go back and reference Claude or occaisionally Google's AI Overview
//as if they were advanced search tools. 
let video = document.getElementById("player1");

// Loading webpage
window.addEventListener("load", function() {
	console.log("Good job opening the window");

});

//Clicking play button
//At this point, I realized one of my bugs was that I was referring to the ID
//as "#[IDName]," and when I asked Claude that was when I realized my mistake and then I got started
document.getElementById("play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
});

//Pausing
document.getElementById("pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
});

//slowing down

document.getElementById("slower").addEventListener("click", function() {
	//I referenced Claude here to talk me through the thinking of my math
	//I learned the actual speed being modified is playbackRate, and defaultPlaybackRate
	//is different, and then I realized how referencing the W3Schools HTML DOM Audio/Video
	//references came handy and fit into this assignment. 
	video.playbackRate = video.playbackRate * 0.9;
	console.log(video.playbackRate);

});

//speeding up
document.getElementById("faster").addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 1.10;
	console.log(video.playbackRate);

});

// skip ahead
document.getElementById("skip").addEventListener("click", function() {
	video.currentTime = video.currentTime + 10;

	//I briefly made a mistake here previously switching up "==" and "=",
	//and I referenced Claude to refresh my knowledge on the syntax of languages like this
	//I was familiar with the syntax before, as this does show up in other languages I've learned in the past.
	if (video.currentTime == video.duration) {
		video.currentTime = 0;
	};
	console.log(video.currentTime);

});

//mute

document.getElementById("mute").addEventListener("click", function() {
	if (video.muted == true) {
		video.muted = false;
		document.getElementById("mute").innerHTML = "Mute";
	} else if (video.muted == false) {
		video.muted = true;
		document.getElementById("mute").innerHTML = "Unmute";

	};

	console.log(video.muted);

});

//volume
document.getElementById("slider").addEventListener("input", function() {
	//I learned from Claude and then double-confirmed with W3Schools
	//that .value returns a numeric value of the input that i was trying to select
	
	let percentage = document.getElementById("slider").value;
	video.volume = percentage / 100;
	let display = video.volume * 100;
	document.getElementById("volume").innerHTML = display + "%";
	console.log(video.volume);
}

);

//old school
document.getElementById("vintage").addEventListener("click", function() {
	//I asked Claude about a reference from W3Schools that referred to CSS and Javascript,
	//Learning about classList helped
	console.log("Old School");
	video.classList.add("oldSchool");
});

//original
document.getElementById("orig").addEventListener("click", function() {
	//I asked Claude about a reference from W3Schools that referred to CSS and Javascript,
	//Learning about classList helped
	console.log("Old School");
	video.classList.remove("oldSchool");
});

function api() {
	return new Promise((resolve,reject)=>{
		setTimeout(() => {
			console.log("Weather Data");
			resolve(200);
		}, 2000);
	});
};

async function getWeatherData() {
	await api();   //1st
	await api();    //2nd time
}
// getWeatherData();


//
function getData(dataId) {
  return new Promise((resolve,reject)=>{
	setTimeout(() => {                  
		console.log("Data",dataId);
    resolve("Success");                   
	}, 1000);
});
};

// async function getAllData() {         //better than promises
// 	await getData(1);        //all other wait for this execution
// 	await getData(2);
// 	await getData(3);
// 	await getData(4);
// 	await getData(5);
// }
// getAllData();

(async() =>{ 						        //IIFE is only call one time immediatly
	await getData(1);     		    
	await getData(2);
	await getData(3);
	await getData(4);
	await getData(5);
})();                          //(); is IIFE (immediatly Invoked Function Expression)
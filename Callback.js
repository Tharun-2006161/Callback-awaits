function admis(adid, rollCallback) {
  console.log("getting roll by adid", adid);
  rollCallback({ rollnum: "9887979" });
}

function roll(rollObj, getNameCallback) {
  console.log("getting name by roll", rollObj.rollnum);
  getNameCallback({ username: "Gnan" });
}

function getname(nameObj) {
  console.log("getting name:", nameObj.username);
}

admis("1223", function (rollObj) {
  roll(rollObj, function (nameObj) {
    getname(nameObj);
  });
});
function example() {
  console.log("B");
}

const example1 = () => {
  console.log("D");
};

console.log("A");
setTimeout(example, 0);
setTimeout(example1, 2000);

console.log("C");

const promisee = new Promise((resolve, reject) => {

    const success = true;



    if (success) {

        resolve("done");

    } else {

        reject("fail");

    }

});



promisee

    .then((res) => {

        console.log(res);

    })

    .catch((err) => {

        console.log(err);

    });

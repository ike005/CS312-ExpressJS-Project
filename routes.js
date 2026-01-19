import fetch from "node-fetch";


const hello = (req, res) => {
  res.send("Hello World!");
};

const fetchedData = async (req, res) => {
  let url;
  let data;

  try {
    url = "https://www.usemodernfullstack.dev/api/v1/users";
    const response = await fetch(url);
    data = await response.json();
  } catch (e) {
    console.error(e);
    res.send("Error fetching data");
    return;
  }

  const result = data
    .map(user => `ID: ${user.id} -- Username: ${user.name}`)
    .join("<br>");

  res.send(result);
};

export {fetchedData, hello}
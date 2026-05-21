const express = require(express);
const cors = require(cors);
const fetch = require(node-fetch);

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = PUT_YOUR_G2BULK_KEY;
const BASE_URL = httpsapi.g2bulk.comv1;

app.get(products, async (req, res) = {
  const response = await fetch(BASE_URL + products, {
    headers { X-API-Key API_KEY }
  });

  const data = await response.json();
  res.json(data);
});

app.post(buy, async (req, res) = {
  const { productId, quantity } = req.body;

  const response = await fetch(`${BASE_URL}products${productId}purchase`, {
    method POST,
    headers {
      Content-Type applicationjson,
      X-API-Key API_KEY
    },
    body JSON.stringify({ quantity })
  });

  const data = await response.json();
  res.json(data);
});

app.listen(3000, () = console.log(Running));
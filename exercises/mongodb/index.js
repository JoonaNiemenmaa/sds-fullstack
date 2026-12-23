import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";

const client = new MongoClient(uri);

const pipeline = [
  {
    $match: {
      likes: {
        $gt: 3,
      },
    },
  },
  {
    $sort: {
      likes: -1,
    },
  },
  {
    $project: {
      title: 1,
      body: 1,
    },
  },
];

(async () => {
  await client.connect();
  const posts = client.db("test").collection("posts");
  const agg = await posts.aggregate(pipeline).toArray();
  console.log(agg);
})();

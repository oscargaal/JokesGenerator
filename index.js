import express from "express"
import axios from "axios"

const app = express();

app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
    try {
        const joke = await axios.get("https://v2.jokeapi.dev/joke/Any")
        console.log(joke.data)
        res.render("index.ejs", {
            setup: joke.data.setup,
            delivery: joke.data.delivery,
            joke: joke.data.joke,
            category: joke.data.category
        })
    } catch (error) {
        console.log(error.response)
    }
})

app.post("/submit", async (req, res) => {
    try {
        let selectedCategory = req.body.category || "Any";

        if (selectedCategory.toLowerCase() === "misc") {
            selectedCategory = "Miscellaneous";
        }

        let flagStrings = Object.keys(req.body).filter(key => key !== "category").join(',');
        let blacklistString = flagStrings ? `?blacklistFlags=${flagStrings}` : "";

        const joke = await axios.get(`https://v2.jokeapi.dev/joke/${selectedCategory}${blacklistString}`);
        
        console.log(joke.data);

        res.render("index.ejs", {
            setup: joke.data.setup || "",
            delivery: joke.data.delivery || "",
            joke: joke.data.joke || "",
            category: joke.data.category
        });

    } catch (error) {
        console.log(error);
        res.send("Error al obtener el chiste.");
    }
});


app.listen(3000, () => {

})
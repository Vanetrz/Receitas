const form = document.querySelector('.formulario')
const lista = document.querySelector('.lista-receitas')
const detalhes = document.querySelector('.detalhes-receita')

// tradução da pesquisa
const traducoes = {"bife":"beef","carne":"beef","carne moída":"minced beef","frango":"chicken","peito de frango":"chicken breast", "asinha de frango":"chicken wing","peixe":"fish","atum":"tuna","salmão":"salmon","porco":"pork","costela":"ribs","presunto":"ham","bacon":"bacon","linguiça":"sausage","ovo":"egg","queijo":"cheese","queijo ralado":"grated cheese","arroz":"rice","macarrão":"pasta","espaguete":"spaghetti","batata":"potato","batata doce":"sweet potato","cenoura":"carrot","tomate":"tomato","alface":"lettuce","cebola":"onion","alho":"garlic","pimentão":"pepper","abobrinha":"zucchini","berinjela":"eggplant","ervilha":"pea","milho":"corn","feijão":"beans","azeite":"olive oil","manteiga":"butter","creme de leite":"cream","leite":"milk","iogurte":"yogurt","farinha":"flour","açúcar":"sugar","mel":"honey","pimenta":"chili","sal":"salt","coentro":"coriander","salsinha":"parsley","manjericão":"basil","orégano":"oregano","alecrim":"rosemary","canela":"cinnamon","noz moscada":"nutmeg","gengibre":"ginger","limão":"lemon","laranja":"orange","maçã":"apple","banana":"banana","uva":"grape","morango":"strawberry","abacaxi":"pineapple","manga":"mango","coco":"coconut","camarão":"shrimp","lula":"squid","polvo":"octopus","caranguejo":"crab","ostra":"oyster"};

// pegar informações do input, quando botão for clicado
form.addEventListener('submit', function(event){
    event.preventDefault()
    let inputValue = event.target[0].value.toLowerCase().trim()

    if(traducoes[inputValue]){
        inputValue = traducoes[inputValue]
    }

    searchRecipes(inputValue)
});

// função para traduzir de PT -> EN
async function traduzir(texto){
    const response = await fetch('https://libretranslate.de/translate', {
        method: "POST",
        body: JSON.stringify({
            q: texto,
            source: "pt",
            target: "en",
            format: "text"
        }),
        headers: { "Content-Type": "application/json" }
    });

    const data = await response.json()
    return data.translatedText
};

// ir até a API e buscar as receitas
async function searchRecipes(ingredient){
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`)
    const data = await response.json()

    showRecipes(data.meals)
};

// exibir as receitas na tela
function showRecipes(recipes){
    lista.innerHTML = recipes.map(item => `
        <div class="card-receita" onclick="getRecipeDetails(${item.idMeal})">
            <img src="${item.strMealThumb}" alt="Foto da receita">
            <h3>${item.strMeal}</h3>
        </div>
        `
    ).join('')
};

async function getRecipeDetails(id){
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,)
    const data = await response.json()
    const recipe = data.meals[0]

    let ingredients = ''

    for(let i = 1; i <= 20; i++){
        if(recipe[`strIngredient${i}`]){
            ingredients += `<li>${recipe[`strIngredient${i}`]} — ${recipe[`strMeasure${i}`]} </li>`
        } else {
            break
        }
    }

    detalhes.innerHTML = `
    <h2>${recipe.strMeal}</h2> 
    <img src="${recipe.strMealThumb}" alt=${recipe.strMeal} class="foto-detalhe">
    <h3>Categoria: ${recipe.strCategory}</h3>
    <h3>Origem: ${recipe.strArea}<h3>
    <h3>Ingredientes:</h3>
    <ul>${ingredients}</ul>
    <h3>Instruções:</h3>
    <p>${recipe.strInstructions}</p>
    `
}
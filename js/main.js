const pokemonName = document.querySelector('.pokemon__name');
const pokemonNumber = document.querySelector('.pokemon__number');
const pokemonImage = document.querySelector('.pokemon__image');

const form = document.querySelector('.form');
const input = document.querySelector('.search__input');
const buttonPrevious = document.querySelector('.button__previous');
const buttonNext = document.querySelector('.button__next');

const statHP = document.querySelector('.stat__hp');
const statAttack = document.querySelector('.stat__attack');
const statDefense = document.querySelector('.stat__defense');
const statSpecialAttack = document.querySelector('.stat__special_attack');
const statSpecialDefense = document.querySelector('.stat__special_defense');
const statSpeed = document.querySelector('.stat__speed');

let searchPokemon = 1;

const buscarpokemon = async (pokemon) => {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);

    if (APIResponse.status === 200) {
        const pokemonData = await APIResponse.json();
        return pokemonData;
    }
}

const renderizarPokemon = async (pokemon) => {
    
    pokemonName.innerHTML = 'Carregando...';
    pokemonNumber.innerHTML = '';
    statHP.innerHTML = '--';
    statAttack.innerHTML = '--';
    statDefense.innerHTML = '--';
    statSpecialAttack.innerHTML = '--';
    statSpecialDefense.innerHTML = '--';
    statSpeed.innerHTML = '--';
    
    const pokemonData = await buscarpokemon(pokemon);

    if (pokemonData) {
        pokemonName.innerHTML = pokemonData.name;
        pokemonNumber.innerHTML = pokemonData.id;
        
        const sprites = pokemonData.sprites;
        const animatedSprite = sprites.versions['generation-v']['black-white'].animated.front_default;
        const defaultSprite = sprites.front_default;
        const homeSprite = sprites.other.home.front_default;

        if (animatedSprite) {
            pokemonImage.src = animatedSprite;
        } else if (homeSprite) {
            pokemonImage.src = homeSprite;
        } else if (defaultSprite) {
            pokemonImage.src = defaultSprite;
        }
        
        pokemonImage.style.display = 'block'; 
        searchPokemon = pokemonData.id;
        
        const statusMap = {
            'hp': statHP,
            'attack': statAttack,
            'defense': statDefense,
            'special-attack': statSpecialAttack,
            'special-defense': statSpecialDefense,
            'speed': statSpeed
        };

        pokemonData.stats.forEach(statItem => {
            const statName = statItem.stat.name;
            const baseStatValue = statItem.base_stat; 
            if (statusMap[statName]) {
                statusMap[statName].innerHTML = baseStatValue;
            }
        });
    } else {
        pokemonImage.style.display = 'none';
        pokemonName.innerHTML = 'Não encontrado';
        pokemonNumber.innerHTML = '';
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    renderizarPokemon(input.value.toLowerCase());
    input.value = '';
})

buttonPrevious.addEventListener('click', () => {
    if (searchPokemon > 1){
        searchPokemon -= 1;
        renderizarPokemon(searchPokemon);
    }
});

buttonNext.addEventListener('click', () => {
    searchPokemon += 1;
    renderizarPokemon(searchPokemon);
});

renderizarPokemon(searchPokemon);
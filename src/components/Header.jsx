function Header({ randomPokemon }) {
  return (
    <header className="header">
      <h1>Pokédex</h1>
      <p>React + Vite + PokéAPI</p>
      {randomPokemon && <p>Eguneko Pokemon: {randomPokemon.name}</p>}
    </header>
  );
}

export default Header;
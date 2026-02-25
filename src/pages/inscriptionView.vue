<template>
  <div class="mobile-wrapper">
    <div class="mobile-screen">
      <div class="app-name">PostMessenger</div>
      
      <form >
        <input type="text"  class="input-field" placeholder="Nom d'utilisateur" required />
        <input type="text"  class="input-field" placeholder="Nom" required />
        <input type="text"  class="input-field" placeholder="Prénom" required />
        <input type="email"  class="input-field" placeholder="Email" required />
        <input type="password"  class="input-field" placeholder="Mot de passe" required />
        <button type="submit" class="btn-signup">S'inscrire</button>
      </form>
      
      <router-link to="/" class="back-link">Retour à l'accueil</router-link>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>

.app-name {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 30px;
  text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.3);
}

form {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.input-field {
  width: 85%;
  padding: 12px 15px;
  margin: 8px 0;
  border-radius: 25px;
  border: none;
  font-size: 1rem;
  outline: none;
}

.btn-signup {
  width: 85%;
  padding: 15px 0;
  margin-top: 20px;
  border-radius: 30px;
  border: none;
  background-color: #ff6b6b;
  font-size: 1.1rem;
  font-weight: bold;
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
}

.btn-signup:hover {
  background-color: #ff5252;
}

.back-link {
  margin-top: 20px;
  color: white;
  text-decoration: none;
  font-size: 0.9rem;
  opacity: 0.8;
}

.back-link:hover {
  opacity: 1;
}
.mobile-wrapper {
  background: #f0f2f5; 
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.mobile-screen {
  width: 100%;
  max-width: 360px; 
  min-height: 100vh;
  background: linear-gradient(to bottom right, #4A90E2, #50E3C2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20px;
  color: white;
  box-sizing: border-box;
}

@media (min-width: 400px) {
  .mobile-screen {
    min-height: 80vh; 
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
}

</style>

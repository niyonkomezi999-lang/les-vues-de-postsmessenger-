<template>
  <div class="mobile-wrapper">
    <div class="mobile-screen">
      <div class="app-name">PostMessenger</div>
      
      <form action="">
        <input type="text" class="input-field" placeholder="Nom d'utilisateur" required />
        <input type="email" class="input-field" placeholder="Email" required />
        <input type="password" class="input-field" placeholder="Mot de passe" required />
        <button type="submit" class="btn-login">Se connecter</button>
      </form>

      <div class="footer-links">
        <router-link to="/inscription">Pas encore de compte ? S'inscrire</router-link>
        <router-link to="/" class="back-home">Retour</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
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
  padding: 30px 20px;
  color: white;
  box-sizing: border-box;
}

@media (min-width: 400px) {
  .mobile-screen {
    min-height: 600px;
    height: 80vh;
    border-radius: 25px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
}

.app-name {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 40px;
  text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.3);
}

form {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.input-field {
  width: 85%;
  padding: 12px 15px;
  margin: 10px 0;
  border-radius: 25px;
  border: none;
  font-size: 1rem;
  outline: none;
}

.btn-login {
  width: 85%;
  padding: 15px 0;
  margin-top: 20px;
  border-radius: 30px;
  border: none;
  background-color: #1dd1a1;
  font-size: 1.1rem;
  font-weight: bold;
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
}

.btn-login:hover {
  background-color: #10ac84;
}

.footer-links {
  margin-top: 25px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.footer-links a {
  color: white;
  text-decoration: none;
  font-size: 0.85rem;
  opacity: 0.9;
}

.footer-links a:hover {
  text-decoration: underline;
  opacity: 1;
}

.back-home {
  font-weight: bold;
}
</style>
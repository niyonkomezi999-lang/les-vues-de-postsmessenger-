<template>
  <div class="home-container">
    <div class="app-name">PostMessenger</div>
    <router-link to="/inscription" class="btn btn-signup">
      Inscription
    </router-link>
    <router-link to="/connexion" class="btn btn-login">
      Se connecter
    </router-link>
  </div>
</template>

<script setup>

</script>

<style scoped>
.home-container {
  background: linear-gradient(to bottom right, #4A90E2, #50E3C2);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  color: #fff;
  width: 100%;
}

.app-name {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 50px;
  text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
}

.btn {
  display: block;
  width: 200px;
  padding: 15px 0;
  margin: 15px 0;
  text-align: center;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  transition: 0.3s;
  text-decoration: none;
  color: #fff;
  border: none;
}

.btn-signup {
  background-color: #ff6b6b;
}

.btn-signup:hover {
  background-color: #ff5252;
}

.btn-login {
  background-color: #1dd1a1;
}

.btn-login:hover {
  background-color: #10ac84;
}

@media (max-width: 400px) {
  .app-name {
    font-size: 2.5rem;
  }
  .btn {
    width: 160px;
    font-size: 1rem;
  }
}
</style>
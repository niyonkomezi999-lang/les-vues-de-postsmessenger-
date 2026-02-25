<template>
  <div class="mobile-wrapper">
    <div class="mobile-screen">
      <nav class="navbar">
        <router-link to="/utilisateurs" class="nav-item active">
          <i class="fa-solid fa-users"></i>
          <span>Utilisateurs</span>
        </router-link>
        <router-link to="/creer" class="nav-item">
          <i class="fa-solid fa-plus"></i>
          <span>Créer</span>
        </router-link>
        <router-link to="/publications" class="nav-item">
          <i class="fa-solid fa-newspaper"></i>
          <span>Publications</span>
        </router-link>
      </nav>

      <div class="content-area">
        <h1 class="titre-page">Utilisateurs</h1>

        <div  class="block-contenu">
          <p class="user-name">Boaz</p>
          <div class="btn-group">
            <button  class="btn2 btn-desabonner">Désabonner</button>
            <router-link to="/publications-utilisateur" class="btn2 btn-publications ">
            Ses publications
            </router-link>
          </div>
        </div>
        <div  class="block-contenu">
          <p class="user-name">Mika</p>
          <div class="btn-group">
            <button  class="btn2 btn-suivre">Suivre</button>
          </div>
        </div>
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
  height: 100vh;
  background: linear-gradient(to bottom right, #4A90E2, #50E3C2);
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden; 
}

@media (min-width: 400px) {
  .mobile-screen {
    height: 85vh;
    border-radius: 25px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
}

.navbar {
  position: absolute; 
  top: 0;
  left: 0;
  width: 100%;
  height: 70px;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 10;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.nav-item {
  text-decoration: none;
  color: #4A90E2;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.75rem;
  font-weight: bold;
  transition: 0.3s;
}

.nav-item i {
  font-size: 1.4rem;
  margin-bottom: 4px;
}

.nav-item.active, .nav-item:hover {
  color: #1dd1a1;
}

.content-area {
  margin-top: 70px; 
  padding: 20px;
  overflow-y: auto;
  flex-grow: 1;
}

.titre-page {
  text-align: center;
  font-size: 1.8rem;
  font-weight: bold;
  color: white;
  margin-bottom: 25px;
}

.block-contenu {
  background-color: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(5px);
  padding: 15px;
  border-radius: 20px;
  margin-bottom: 15px;
}

.user-name {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 15px;
  color: white;
}

.btn-group {
  display: flex;
  gap: 10px;
}

.btn2 {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 25px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn-suivre { background-color: #1dd1a1; }
.btn-suivre:hover { background-color: #10ac84; }

.btn-desabonner { background-color: #ff6b6b; }
.btn-desabonner:hover { background-color: #ff5252; }

.btn-publications { background-color: #576574;text-decoration: none; }
.btn-publications:hover { background-color: #2f3640; }

.content-area::-webkit-scrollbar { width: 4px; }
.content-area::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}
</style>
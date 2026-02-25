<template>
  <div class="mobile-wrapper">
    <div class="mobile-screen">
      <nav class="navbar">
        <router-link to="/utilisateurs" class="nav-item">
          <i class="fa-solid fa-users"></i>
          <span>Utilisateurs</span>
        </router-link>
        <router-link to="/creer" class="nav-item active">
          <i class="fa-solid fa-plus"></i>
          <span>Créer</span>
        </router-link>
        <router-link to="/publications" class="nav-item">
          <i class="fa-solid fa-newspaper"></i>
          <span>Publications</span>
        </router-link>
      </nav>

      <div class="content-area">
        <h1 class="titre-page">Créer un post</h1>

        <div  class="block-contenu">
          <p class="date-post">le 24/02/2025</p>
          <p class="contenu">Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, rem.</p>
        </div>
        <div  class="block-contenu">
          <p class="date-post">le 24/01/2025</p>
          <p class="contenu">Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, rem.</p>
        </div>
      </div>

      <form class="form-post">
        <textarea 
           
          placeholder="Quoi de neuf ?" 
          rows="1" 
          required
        ></textarea>
        <button type="submit">Publier</button>
      </form>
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
}

.nav-item i { font-size: 1.4rem; margin-bottom: 4px; }
.nav-item.active { color: #1dd1a1; }

.content-area {
  margin-top: 70px;
  padding: 20px;
  padding-bottom: 90px; 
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
  background-color: rgba(0, 0, 0, 0.2);
  padding: 15px;
  border-radius: 20px;
  margin-bottom: 12px;
}

.date-post {
  text-align: center;
  font-size: 0.8rem;
  color: #fbff00; 
  margin-bottom: 8px;
}

.contenu {
  font-size: 1.1rem;
  line-height: 1.3;
  color: #fff;
}

.form-post {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 15px;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  gap: 10px;
  align-items: center;
  box-sizing: border-box;
  border-top: 1px solid rgba(0,0,0,0.1);
}

textarea {
  flex: 1;
  padding: 12px;
  border: 2px solid #a70450;
  border-radius: 20px;
  resize: none;
  font-size: 1rem;
  outline: none;
}

button {
  background-color: #a70450;
  color: white;
  border: none;
  border-radius: 20px;
  padding: 12px 18px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover { background-color: #8c0342; }

.content-area::-webkit-scrollbar { width: 4px; }
.content-area::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}
</style>
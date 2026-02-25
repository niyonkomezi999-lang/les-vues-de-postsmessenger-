<template>
  <div class="mobile-wrapper">
    <div class="mobile-screen">
      <header class="header-nav">
        <router-link to="/utilisateurs" class="btn-retour">
          <i class="fa-solid fa-arrow-left"></i> Retour aux utilisateurs
        </router-link>
      </header>

      <div class="content-area">
        <div class="titre-page">Publications de Boaz</div>

        <div class="block-contenu">
          <p class="date-post">15/02/2026 &nbsp;6:00 am</p>
          <p class="contenu">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure rerum maxime labore quaerat, commodi
            dolorum ea, temporibus animi earum, quidem veniam esse. Est, cupiditate velit?
          </p>
        </div>

        <div class="block-contenu">
          <p class="date-post">10/02/2026 &nbsp;8:00 am</p>
          <p class="contenu">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Accusantium, pariatur.
          </p>
        </div>

        <div class="block-contenu">
          <p class="date-post">15/02/2025 &nbsp;2:00 pm</p>
          <p class="contenu">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic vel optio recusandae totam consequuntur,
            voluptate non asperiores aut impedit rerum voluptates eius harum reprehenderit?
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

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

.header-nav {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 10;
}

.btn-retour {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 50px;
  background-color: #1dd1a1;
  color: white;
  font-weight: bold;
  text-decoration: none;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
}

.btn-retour:hover {
  background-color: #10ac84;
}

.content-area {
  margin-top: 50px; 
  padding: 20px;
  overflow-y: auto;
  flex-grow: 1;
}

.titre-page {
  text-align: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin: 20px 0;
}

.block-contenu {
  background-color: rgba(0, 0, 0, 0.2);
  padding: 15px;
  border-radius: 20px;
  margin-bottom: 15px;
}

.date-post {
  text-align: center;
  font-size: 0.9rem;
  color: yellow;
  margin-bottom: 8px;
}

.contenu {
  font-size: 1rem;
  line-height: 1.4;
  color: #fff;
}

.content-area::-webkit-scrollbar { width: 4px; }
.content-area::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 10px;
}
</style>
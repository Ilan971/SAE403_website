<template>
  <div class="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
    <!-- Navigation Bar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        <div class="flex items-center gap-2 sm:gap-3 min-w-0">
          <div class="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <svg class="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <span class="text-base sm:text-lg font-extrabold tracking-wide text-gray-900 truncate">Bosto<span class="text-blue-600">campus</span></span>
        </div>
        <div class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-500">
          <a href="#projets" class="hover:text-gray-900 transition-colors">Projets SAE</a>
          <a href="#formation" class="hover:text-gray-900 transition-colors">Formation MMI</a>
          <a href="#campus" class="hover:text-gray-900 transition-colors">Le Campus</a>
        </div>
        <!-- Desktop buttons -->
        <div class="hidden sm:flex items-center gap-3 md:gap-4">
          <router-link to="/login" class="px-5 md:px-7 py-2.5 md:py-3 text-sm md:text-[15px] font-extrabold text-blue-600 border border-blue-500/40 bg-blue-50 hover:bg-blue-100 hover:text-blue-700 hover:border-blue-500 hover:-translate-y-0.5 rounded-xl transition-all whitespace-nowrap">
            Connexion
          </router-link>
          <router-link to="/register" class="px-5 md:px-7 py-2.5 md:py-3 text-sm md:text-[15px] font-extrabold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all whitespace-nowrap">
            S'inscrire
          </router-link>
        </div>
        <!-- Mobile hamburger button -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="sm:hidden flex items-center justify-center w-10 h-10 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none" aria-label="Menu">
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <!-- Mobile menu panel -->
      <div v-show="mobileMenuOpen" class="sm:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 px-4 pb-5 pt-3 space-y-3 animate-slide-down">
        <a href="#projets" @click="mobileMenuOpen = false" class="block px-4 py-3 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors">Projets SAE</a>
        <a href="#formation" @click="mobileMenuOpen = false" class="block px-4 py-3 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors">Formation MMI</a>
        <a href="#campus" @click="mobileMenuOpen = false" class="block px-4 py-3 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-xl transition-colors">Le Campus</a>
        <div class="border-t border-gray-200 pt-3 flex flex-col gap-2">
          <router-link to="/login" @click="mobileMenuOpen = false" class="block text-center px-5 py-3 text-sm font-extrabold text-blue-600 border border-blue-500/40 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all">
            Connexion
          </router-link>
          <router-link to="/register" @click="mobileMenuOpen = false" class="block text-center px-5 py-3 text-sm font-extrabold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-xl shadow-lg shadow-blue-500/30 transition-all">
            S'inscrire
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative pt-32 pb-24 px-6 overflow-hidden min-h-[90vh] flex items-center">
      <!-- Ambient glow -->
      <div class="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-100/60 blur-[150px] rounded-full pointer-events-none"></div>
      <div class="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-50/80 blur-[150px] rounded-full pointer-events-none"></div>
      <div class="absolute top-[30%] left-[50%] w-[400px] h-[400px] bg-blue-100/40 blur-[120px] rounded-full pointer-events-none"></div>

      <div class="max-w-7xl mx-auto w-full relative z-10">
        <div class="max-w-3xl">
          <div class="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 text-sm font-bold text-blue-600 mb-8">
            <span class="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
            Formation MMI — BUT Métiers du Multimédia et de l'Internet
          </div>
          <h1 class="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight mb-8">
            Découvrez les
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700"> projets SAE </span>
            de nos étudiants
          </h1>
          <p class="text-xl text-gray-500 leading-relaxed mb-12 max-w-2xl">
            Explorez les réalisations de la formation MMI : développement web, design UX/UI,
            audiovisuel, communication digitale et bien plus encore.
          </p>
          <div class="flex flex-wrap gap-5 mt-6">
            <a href="#projets" class="px-10 py-5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 rounded-2xl text-lg font-extrabold text-white shadow-xl shadow-blue-500/30 transition-all hover:-translate-y-1">
              Explorer les projets
            </a>
            <a href="#formation" class="px-10 py-5 border-2 border-blue-500 text-blue-600 bg-blue-50 hover:bg-blue-100 hover:border-blue-600 hover:text-blue-700 rounded-2xl text-lg font-extrabold transition-all hover:-translate-y-1">
              En savoir plus
            </a>
          </div>
        </div>

        <!-- Stats flottants -->
        <div class="grid grid-cols-3 gap-6 mt-20 max-w-lg">
          <div class="text-center">
            <p class="text-3xl font-extrabold text-gray-900">{{ saes.length || '—' }}</p>
            <p class="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Projets SAE</p>
          </div>
          <div class="text-center border-x border-gray-200">
            <p class="text-3xl font-extrabold text-gray-900">3</p>
            <p class="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Années</p>
          </div>
          <div class="text-center">
            <p class="text-3xl font-extrabold text-gray-900">MMI</p>
            <p class="text-xs text-gray-500 font-bold uppercase tracking-wider mt-1">Formation</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Projets SAE Section -->
    <section id="projets" class="py-24 px-6 relative">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-sm font-bold text-blue-600 uppercase tracking-widest">Portfolio</span>
          <h2 class="text-4xl md:text-5xl font-extrabold mt-4 tracking-tight text-gray-900">Projets SAE publiés</h2>
          <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Les Situations d’Apprentissage et d’Évaluation réalisées par nos étudiants tout au long de leur cursus.</p>
        </div>

        <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="i in 6" :key="i" class="bg-gray-100 rounded-3xl h-[320px] animate-pulse border border-gray-200"></div>
        </div>

        <div v-else-if="saes.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="(sae, index) in saes" :key="sae.id" 
               class="group bg-white rounded-3xl border border-gray-200 overflow-hidden hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col">
            <!-- Cover -->
            <div class="h-48 w-full relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br opacity-80 z-10"
                   :class="coverGradients[index % coverGradients.length]"></div>
              <div class="absolute inset-0 z-20 flex items-center justify-center">
                <span class="text-6xl font-extrabold text-white/20">S{{ sae.semestre }}</span>
              </div>
            </div>
            <!-- Content -->
            <div class="p-6 flex flex-col flex-1">
              <div class="flex items-center gap-2 mb-3">
                <span class="bg-blue-50 text-blue-600 text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md border border-blue-200">Semestre {{ sae.semestre }}</span>
                <span class="bg-gray-100 text-gray-600 text-[11px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md border border-gray-200">{{ sae.anneeUniversitaire }}</span>
              </div>
              <h3 class="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight mb-3">{{ sae.titre }}</h3>
              <p class="text-sm text-gray-500 line-clamp-2 flex-1">{{ sae.description || 'Projet réalisé dans le cadre de la formation MMI.' }}</p>
              <div class="mt-5 pt-4 border-t border-gray-200 flex justify-between items-center">
                <span class="text-xs text-gray-500 font-medium">
                  <svg class="w-4 h-4 inline mr-1 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {{ formatDate(sae.dateEcheance) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="text-center py-20">
          <p class="text-gray-500 text-lg">Aucun projet SAE publié pour le moment.</p>
        </div>
      </div>
    </section>

    <!-- Formation MMI Section -->
    <section id="formation" class="py-24 px-6 relative">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50 to-transparent pointer-events-none"></div>
      <div class="max-w-7xl mx-auto relative z-10">
        <div class="text-center mb-16">
          <span class="text-sm font-bold text-blue-600 uppercase tracking-widest">Formation</span>
          <h2 class="text-4xl md:text-5xl font-extrabold mt-4 tracking-tight">BUT MMI en 3 ans</h2>
          <p class="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">Un parcours complet pour devenir un professionnel polyvalent du numérique.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="(comp, i) in competences" :key="i" 
               class="bg-white rounded-3xl p-8 border border-gray-200 hover:border-blue-400 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg">
            <div class="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3"
                 :class="comp.bgClass">
              <component :is="comp.iconComponent" class="w-7 h-7 text-white" />
            </div>
            <h3 class="text-lg font-bold text-gray-900 mb-3">{{ comp.title }}</h3>
            <p class="text-sm text-gray-500 leading-relaxed">{{ comp.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Campus Section -->
    <section id="campus" class="py-24 px-6 relative">
      <div class="max-w-7xl mx-auto">
        <div class="bg-gray-50 rounded-[32px] border border-gray-200 overflow-hidden relative">
          <div class="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 blur-[150px] rounded-full pointer-events-none"></div>
          
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div class="p-12 lg:p-16 flex flex-col justify-center relative z-10">
              <span class="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Notre Campus</span>
              <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">Un environnement propice à la créativité</h2>
              <p class="text-gray-500 leading-relaxed mb-8">
                Le département MMI offre des équipements de pointe : studios audiovisuels, 
                salles informatiques, espaces de coworking et laboratoires créatifs. 
                Nos étudiants bénéficient d'un cadre moderne et stimulant pour développer 
                leurs compétences numériques.
              </p>
              <div class="grid grid-cols-2 gap-6">
                <div>
                  <p class="text-2xl font-extrabold text-gray-900">120+</p>
                  <p class="text-sm text-gray-500 font-medium mt-1">Étudiants par promotion</p>
                </div>
                <div>
                  <p class="text-2xl font-extrabold text-gray-900">15+</p>
                  <p class="text-sm text-gray-500 font-medium mt-1">Enseignants spécialisés</p>
                </div>
                <div>
                  <p class="text-2xl font-extrabold text-gray-900">92%</p>
                  <p class="text-sm text-gray-500 font-medium mt-1">Taux d'insertion</p>
                </div>
                <div>
                  <p class="text-2xl font-extrabold text-gray-900">6</p>
                  <p class="text-sm text-gray-500 font-medium mt-1">Semestres de formation</p>
                </div>
              </div>
            </div>
            <div class="h-80 lg:h-auto bg-gradient-to-br from-blue-600/30 to-blue-800/30 flex items-center justify-center">
              <div class="text-center px-8 relative z-10">
                <div class="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-2xl shadow-blue-500/30 mb-6">
                  <svg class="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <p class="text-2xl font-extrabold text-gray-900">IUT — Département MMI</p>
                <p class="text-gray-700 mt-2">Métiers du Multimédia et de l'Internet</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-12 px-6 border-t border-gray-200">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
            <svg class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
            </svg>
          </div>
          <span class="text-sm font-bold text-gray-500">Bostocampus © {{ new Date().getFullYear() }}</span>
        </div>
        <div class="flex items-center gap-6 text-sm text-gray-500">
          <router-link to="/login" class="hover:text-gray-900 transition-colors">Connexion</router-link>
          <a href="#projets" class="hover:text-gray-900 transition-colors">Projets</a>
          <a href="#formation" class="hover:text-gray-900 transition-colors">Formation</a>
          <a href="#campus" class="hover:text-gray-900 transition-colors">Campus</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, h } from 'vue';
import axios from 'axios';

const saes = ref([]);
const isLoading = ref(true);
const mobileMenuOpen = ref(false);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const coverGradients = [
  'from-blue-600 to-blue-800',
  'from-blue-500 to-blue-700',
  'from-blue-700 to-blue-900',
  'from-blue-400 to-blue-600',
  'from-blue-500 to-blue-800',
  'from-blue-600 to-blue-700',
];

// Simple icon components
const CodeIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-7 h-7' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' })]) };
const PaletteIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-7 h-7' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' })]) };
const VideoIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-7 h-7' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' })]) };
const MegaphoneIcon = { render: () => h('svg', { fill: 'none', viewBox: '0 0 24 24', stroke: 'currentColor', class: 'w-7 h-7' }, [h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' })]) };

const competences = [
  { title: 'Développement Web', description: 'HTML, CSS, JavaScript, frameworks modernes (Vue.js, React), bases de données et API.', bgClass: 'bg-blue-600', iconComponent: CodeIcon },
  { title: 'Design UX/UI', description: 'Conception centrée utilisateur, prototypage, identité visuelle et design d\'interfaces.', bgClass: 'bg-blue-700', iconComponent: PaletteIcon },
  { title: 'Audiovisuel', description: 'Production vidéo, montage, motion design, photographie et post-production.', bgClass: 'bg-blue-500', iconComponent: VideoIcon },
  { title: 'Communication', description: 'Stratégie digitale, réseaux sociaux, rédaction web et marketing de contenu.', bgClass: 'bg-blue-800', iconComponent: MegaphoneIcon },
];

const formatDate = (dateString) => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
};

const mockSaes = [
  { id: 1, titre: 'Refonte de site web vitrine', description: 'Création d\'un site web responsive pour une entreprise locale avec intégration de maquettes Figma et développement sous Vue.js.', semestre: 1, anneeUniversitaire: '2025-2026', dateEcheance: '2025-11-15' },
  { id: 2, titre: 'Campagne de communication digitale', description: 'Élaboration d\'une stratégie Social Media complète, création de visuels et planning éditorial pour un événement culturel.', semestre: 2, anneeUniversitaire: '2025-2026', dateEcheance: '2026-03-20' },
  { id: 3, titre: 'Court-métrage publicitaire', description: 'Scénarisation, tournage et montage d\'une vidéo promotionnelle de 2 minutes pour un produit innovant avec effets visuels.', semestre: 3, anneeUniversitaire: '2026-2027', dateEcheance: '2026-10-10' }
];

onMounted(async () => {
  try {
    const response = await axios.get(`${API_URL}/api/sae/public`);
    saes.value = response.data || [];
    
    if (saes.value.length === 0) {
      saes.value = mockSaes;
    }
  } catch (error) {
    console.error('Erreur chargement SAE publiques:', error);
    saes.value = mockSaes;
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}
.animate-slide-down {
  animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes slideDown {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

<template>
  <div class="space-y-7 relative max-w-7xl mx-auto pb-12">
    <!-- Header -->
    <div class="pb-6 border-b-[1.5px] border-[#141414]">
      <router-link
        to="/student/dashboard"
        class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#524E46] hover:text-[#141414] mb-4 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Retour au tableau de bord
      </router-link>

      <div class="flex flex-wrap items-center gap-3">
        <template v-if="!isLoading && sae">
          <h2 class="font-display text-3xl sm:text-4xl font-extrabold text-[#141414] tracking-tight">
            {{ sae.titre }}
          </h2>
          <span
            class="neo-badge"
            :class="sae.isPublic ? 'bg-[#D8F3DC] text-[#1B4332]' : 'bg-[#EFEAD9] text-[#524E46]'"
          >
            {{ sae.isPublic ? 'Publique' : 'Privée' }}
          </span>
          <span class="neo-badge bg-[#F4C430] text-[#141414]">
            Semestre {{ sae.semestre }}
          </span>
        </template>
        <span v-else-if="isLoading" class="h-9 bg-[#EFEAD9] rounded w-64 animate-pulse inline-block"></span>
      </div>
    </div>

    <!-- Interface Détaillée -->
    <div v-if="sae && !isLoading" class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Section Info Principale (Gauche, 2/3) -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Description -->
        <div class="neo-card-sm overflow-hidden bg-white">
          <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
            <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="font-display text-base font-bold text-[#141414]">Consignes et description du projet</h3>
          </div>
          <div class="p-6 text-[#524E46] whitespace-pre-wrap leading-relaxed text-sm">
            {{ sae.description || 'Aucune description fournie pour ce projet.' }}
          </div>
        </div>

        <!-- Documents / Ressources -->
        <div class="neo-card-sm overflow-hidden bg-white">
          <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
            <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <h3 class="font-display text-base font-bold text-[#141414]">Documents & Ressources</h3>
          </div>

          <ul v-if="referenceDocs.length > 0" class="divide-y divide-[#DCD5C4]">
            <li v-for="doc in referenceDocs" :key="doc.id" class="px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#FFFDF7] transition-colors">
              <div class="flex items-center gap-3.5 min-w-0">
                <div
                  class="shrink-0 h-10 w-10 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center"
                  :class="doc.type === 'consigne' ? 'bg-[#EDE9FE] text-[#4C1D95]' : 'bg-[#D8F3DC] text-[#1B4332]'"
                >
                  <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-bold text-[#141414] truncate">{{ doc.nom }}</p>
                  <span
                    class="neo-badge mt-1"
                    :class="doc.type === 'consigne' ? 'bg-[#EDE9FE] text-[#4C1D95]' : 'bg-[#D8F3DC] text-[#1B4332]'"
                  >
                    {{ doc.type }}
                  </span>
                </div>
              </div>
              <a :href="doc.cheminFichier" target="_blank" class="neo-btn neo-btn-ghost px-3.5 py-1.5 text-xs shrink-0">
                Ouvrir ↗
              </a>
            </li>
          </ul>
          <div v-else class="px-6 py-10 text-center">
            <p class="text-sm font-medium text-[#524E46]">Aucun document de référence n'est rattaché à cette SAE.</p>
          </div>
        </div>

        <!-- SECTION DÉPÔT DE FICHIER (RENDU ÉTUDIANT) -->
        <div class="neo-card-sm overflow-hidden relative bg-white">
          <div v-if="isUploading" class="absolute inset-0 bg-[#F6F3EA]/80 z-10 flex items-center justify-center">
            <span class="neo-badge bg-[#F4C430] text-[#141414] px-4 py-2">ENVOI EN COURS...</span>
          </div>

          <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <h3 class="font-display text-base font-bold text-[#141414]">Déposer mon travail</h3>
            </div>
            <span v-if="isDeadlinePassed" class="neo-badge bg-[#FFE5DC] text-[#9B2226]">
              Date limite dépassée
            </span>
            <span v-else-if="sae.dateEcheance" class="neo-badge bg-[#D8F3DC] text-[#1B4332]">
              Ouvert au dépôt
            </span>
          </div>

          <div class="p-6 space-y-6">
            <!-- Rendu existant -->
            <div v-if="existingSubmission" class="bg-[#D8F3DC] border-[1.5px] border-[#141414] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3.5 min-w-0">
                <div class="shrink-0 h-11 w-11 rounded-lg bg-white border-[1.5px] border-[#141414] flex items-center justify-center shadow-[2px_2px_0px_#141414]">
                  <svg class="h-5 w-5 text-[#2D6A4F]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <p class="font-mono text-[11px] font-bold text-[#1B4332] uppercase tracking-wider">Fichier déposé</p>
                  <p class="text-sm font-bold text-[#141414] truncate">{{ existingSubmission.nom }}</p>
                  <p class="font-mono text-[11px] text-[#1B4332]/80 mt-0.5">
                    Déposé le {{ new Date(existingSubmission.dateDepot).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}
                  </p>
                </div>
              </div>
              <a :href="existingSubmission.cheminFichier" target="_blank" class="neo-btn neo-btn-ghost px-4 py-2 text-xs shrink-0">
                Voir le fichier ↗
              </a>
            </div>

            <!-- Note reçue -->
            <div v-if="myNote" class="bg-[#FFF5CF] border-[1.5px] border-[#141414] rounded-xl p-5 space-y-4">
              <div class="flex items-center justify-between">
                <span class="neo-badge bg-[#F4C430] text-[#141414]">ÉVALUATION REÇUE</span>
                <span class="font-mono text-xs text-[#524E46]">
                  {{ new Date(myNote.dateNotation).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }}
                </span>
              </div>
              <div class="flex flex-col sm:flex-row sm:items-center gap-5">
                <div class="shrink-0">
                  <p class="font-mono text-4xl font-extrabold text-[#141414] tabular-nums">
                    {{ myNote.valeur }}<span class="text-lg text-[#524E46] font-bold">/20</span>
                  </p>
                </div>
                <div v-if="myNote.commentaire" class="flex-1 sm:pl-5 sm:border-l-[1.5px] sm:border-[#141414]">
                  <p class="font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-1">Commentaire</p>
                  <p class="text-sm text-[#141414] leading-relaxed">{{ myNote.commentaire }}</p>
                </div>
              </div>
            </div>

            <!-- Zone de dépôt -->
            <div>
              <p v-if="existingSubmission" class="font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-2.5">
                {{ myNote ? 'Le travail a été noté — vous pouvez toujours mettre à jour votre fichier' : 'Remplacer le fichier déposé' }}
              </p>
              <label
                class="flex flex-col items-center justify-center w-full rounded-xl cursor-pointer transition-colors border-[1.5px] border-dashed border-[#141414]"
                :class="selectedFile || isDragging ? 'bg-[#FFF5CF]' : 'bg-[#F6F3EA] hover:bg-[#EFEAD9]'"
                @dragover.prevent="isDragging = true"
                @dragleave.prevent="isDragging = false"
                @drop.prevent="handleDrop"
              >
                <div class="flex flex-col items-center justify-center py-9 px-6 text-center">
                  <template v-if="!selectedFile">
                    <div class="h-12 w-12 rounded-lg bg-white border-[1.5px] border-[#141414] flex items-center justify-center mb-3 shadow-[2px_2px_0px_#141414]">
                      <svg class="w-6 h-6 text-[#141414]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p class="text-sm font-bold text-[#141414] mb-1">Cliquez pour sélectionner un fichier</p>
                    <p class="text-xs text-[#524E46]">ou glissez-déposez votre fichier ici</p>
                    <p class="font-mono text-[11px] text-[#787268] mt-2">PDF, ZIP, DOCX, images... (max. 10 Mo)</p>
                  </template>
                  <template v-else>
                    <div class="h-12 w-12 rounded-lg bg-[#D8F3DC] border-[1.5px] border-[#141414] flex items-center justify-center mb-3 shadow-[2px_2px_0px_#141414]">
                      <svg class="w-6 h-6 text-[#1B4332]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p class="text-sm font-bold text-[#141414] mb-0.5">{{ selectedFile.name }}</p>
                    <p class="font-mono text-xs text-[#524E46]">{{ formatFileSize(selectedFile.size) }}</p>
                    <p class="text-xs text-[#524E46] mt-2 underline">Cliquer pour changer de fichier</p>
                  </template>
                </div>
                <input type="file" class="hidden" @change="handleFileSelect" />
              </label>

              <!-- Nom personnalisé + Envoyer -->
              <div v-if="selectedFile" class="mt-4 space-y-3">
                <div>
                  <label class="block font-mono text-xs font-semibold uppercase tracking-wider text-[#141414] mb-1.5">Nom du livrable</label>
                  <input type="text" v-model="submissionName" class="neo-input w-full text-sm px-3.5 py-2.5 font-medium" placeholder="ex: Livrable final SAE 4.03" />
                </div>
                <div class="flex gap-3">
                  <button @click="submitFile" :disabled="isUploading" class="neo-btn neo-btn-primary flex-1 py-2.5 text-sm">
                    {{ isUploading ? 'Envoi en cours...' : (existingSubmission ? 'Remplacer le fichier' : 'Envoyer mon travail') }}
                  </button>
                  <button @click="cancelSelection" type="button" class="neo-btn neo-btn-ghost px-5 py-2.5 text-sm">
                    Annuler
                  </button>
                </div>
              </div>

              <!-- Message d'erreur -->
              <div v-if="uploadError" class="mt-4 p-3.5 bg-[#FFE5DC] border-[1.5px] border-[#141414] rounded-lg flex items-center gap-2.5 text-sm font-semibold text-[#9B2226]">
                <svg class="w-5 h-5 text-[#E76F51] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                </svg>
                <span>{{ uploadError }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Métadonnées (Droite) -->
      <div class="space-y-6">
        <div class="neo-card-sm overflow-hidden bg-white">
          <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
            <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 class="font-display text-base font-bold text-[#141414]">Informations clés</h3>
          </div>
          <div class="p-5 space-y-5">
            <div>
              <span class="block font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-1.5">Année universitaire</span>
              <span class="font-mono font-bold bg-[#F6F3EA] px-3 py-1.5 rounded-lg inline-block border-[1.5px] border-[#141414] text-sm text-[#141414]">
                {{ sae.anneeUniversitaire }}
              </span>
            </div>
            <div class="pt-5 border-t border-[#DCD5C4]">
              <span class="block font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-1.5">Date limite de rendu</span>
              <span class="font-mono font-bold flex items-center gap-2 bg-[#FFF5CF] px-3 py-2 rounded-lg border-[1.5px] border-[#141414] text-xs text-[#141414]">
                <svg class="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ sae.dateEcheance ? new Date(sae.dateEcheance).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Non définie' }}
              </span>
            </div>
            <!-- Visibilité Toggle -->
            <div class="pt-5 border-t border-[#DCD5C4]">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <span class="block font-mono text-[11px] font-semibold text-[#524E46] uppercase tracking-wider mb-0.5">Portfolio public</span>
                  <p class="text-xs text-[#524E46]">
                    {{ canTogglePublish ? 'Afficher cette SAE sur la vitrine.' : 'Déposez un rendu pour activer la publication.' }}
                  </p>
                </div>
                <button
                  @click="togglePublish"
                  :disabled="isPublishing || !canTogglePublish"
                  class="relative inline-flex h-7 w-13 shrink-0 rounded-full border-[1.5px] border-[#141414] transition-colors duration-200 focus:outline-none p-0.5 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  :class="sae.isPublic ? 'bg-[#2D6A4F]' : 'bg-[#EFEAD9]'"
                >
                  <span
                    class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white border border-[#141414] transition duration-200"
                    :class="sae.isPublic ? 'translate-x-6' : 'translate-x-0'"
                  ></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Résumé du statut -->
        <div class="neo-card-sm overflow-hidden bg-white">
          <div class="px-6 py-4 bg-[#EFEAD9] border-b-[1.5px] border-[#141414] flex items-center gap-2">
            <svg class="h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="font-display text-base font-bold text-[#141414]">Statut</h3>
          </div>
          <div class="p-5 space-y-3.5">
            <div class="flex items-center gap-3">
              <div
                class="h-8 w-8 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center shrink-0"
                :class="existingSubmission ? 'bg-[#D8F3DC] text-[#1B4332]' : 'bg-[#EFEAD9] text-[#524E46]'"
              >
                <svg v-if="existingSubmission" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01" />
                </svg>
              </div>
              <p class="text-sm font-bold" :class="existingSubmission ? 'text-[#1B4332]' : 'text-[#524E46]'">
                {{ existingSubmission ? 'Travail déposé' : 'En attente de dépôt' }}
              </p>
            </div>
            <div class="flex items-center gap-3">
              <div
                class="h-8 w-8 rounded-lg border-[1.5px] border-[#141414] flex items-center justify-center shrink-0"
                :class="myNote ? 'bg-[#F4C430] text-[#141414]' : 'bg-[#EFEAD9] text-[#524E46]'"
              >
                <svg v-if="myNote" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01" />
                </svg>
              </div>
              <p class="text-sm font-bold" :class="myNote ? 'text-[#141414]' : 'text-[#524E46]'">
                {{ myNote ? `Noté : ${myNote.valeur}/20` : 'En attente de correction' }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Erreur / Introuvable -->
    <div v-if="!isLoading && !sae" class="neo-card-flat bg-[#FFE5DC] p-6 text-center">
      <p class="text-sm font-bold text-[#9B2226]">Impossible de charger les détails de cette SAE. Elle est potentiellement non accessible.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '../services/api';
import { useAuthStore } from '../stores/authStore';
import { toast } from 'vue3-toastify';

const route = useRoute();
const authStore = useAuthStore();
const sae = ref(null);
const isLoading = ref(true);
const isPublishing = ref(false);

const selectedFile = ref(null);
const submissionName = ref('');
const isUploading = ref(false);
const uploadError = ref('');
const isDragging = ref(false);

const myNote = ref(null);

const referenceDocs = computed(() => {
  if (!sae.value || !sae.value.documents) return [];
  return sae.value.documents.filter(doc => doc.type !== 'rendu');
});

const existingSubmission = computed(() => {
  if (!sae.value || !sae.value.documents || !authStore.user) return null;
  return sae.value.documents.find(doc => doc.type === 'rendu' && doc.userId === authStore.user.id);
});

const canTogglePublish = computed(() => {
  if (!sae.value || !authStore.user) return false;
  if (authStore.user.role === 'ROLE_ADMIN' || authStore.user.role === 'ROLE_PROF') return true;
  const isAssigned = (sae.value.users || []).some(u => u.id === authStore.user.id);
  return isAssigned || Boolean(existingSubmission.value);
});

const isDeadlinePassed = computed(() => {
  if (!sae.value || !sae.value.dateEcheance) return false;
  return new Date(sae.value.dateEcheance) < new Date();
});

const loadSae = async () => {
  try {
    const response = await api.get(`/sae/${route.params.id}`);
    sae.value = response.data.data || response.data;
    await fetchMyNote();
  } catch (error) {
    console.error('Erreur:', error);
  } finally {
    isLoading.value = false;
  }
};

const fetchMyNote = async () => {
  try {
    const response = await api.get(`/notes/sae/${route.params.id}`);
    const notes = response.data;
    if (authStore.user && Array.isArray(notes)) {
      myNote.value = notes.find(n => n.etudiantId === authStore.user.id) || null;
    }
  } catch (error) {
    myNote.value = null;
  }
};

const handleFileSelect = (event) => {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      uploadError.value = 'Le fichier dépasse la taille maximale de 10 Mo.';
      return;
    }
    uploadError.value = '';
    selectedFile.value = file;
    if (!submissionName.value) {
      submissionName.value = file.name.split('.').slice(0, -1).join('.');
    }
  }
};

const handleDrop = (event) => {
  isDragging.value = false;
  const file = event.dataTransfer.files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      uploadError.value = 'Le fichier dépasse la taille maximale de 10 Mo.';
      return;
    }
    uploadError.value = '';
    selectedFile.value = file;
    if (!submissionName.value) {
      submissionName.value = file.name.split('.').slice(0, -1).join('.');
    }
  }
};

const cancelSelection = () => {
  selectedFile.value = null;
  submissionName.value = '';
  uploadError.value = '';
};

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' o';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' Ko';
  return (bytes / 1048576).toFixed(1) + ' Mo';
};

const submitFile = async () => {
  if (!selectedFile.value) return;

  isUploading.value = true;
  uploadError.value = '';

  try {
    if (existingSubmission.value) {
      try {
        await api.delete(`/documents/${existingSubmission.value.id}`);
      } catch (deleteError) {
        console.warn('Impossible de supprimer l\'ancien rendu, on continue:', deleteError);
      }
    }

    const fd = new FormData();
    fd.append('nom', submissionName.value || selectedFile.value.name);
    fd.append('type', 'rendu');
    fd.append('fichier', selectedFile.value);
    fd.append('saeId', route.params.id);

    await api.post('/documents', fd);

    toast.success('Votre travail a été déposé avec succès !');

    selectedFile.value = null;
    submissionName.value = '';

    isLoading.value = true;
    await loadSae();
  } catch (error) {
    console.error('Erreur upload:', error);
    if (error.response && error.response.data && error.response.data.message) {
      uploadError.value = error.response.data.message;
    } else {
      uploadError.value = "Une erreur est survenue lors de l'envoi. Veuillez réessayer.";
    }
  } finally {
    isUploading.value = false;
  }
};

const togglePublish = async () => {
  isPublishing.value = true;
  try {
    const response = await api.patch(`/sae/${sae.value.id}/publish`);
    sae.value.isPublic = response.data.isPublic;
    toast.success(sae.value.isPublic ? 'Votre SAE est maintenant affichée sur le portfolio public.' : 'Votre SAE est redevenue privée.');
  } catch (error) {
    console.error('Erreur de publication:', error);
    toast.error(error.response?.data?.message || 'Impossible de modifier la visibilité.');
  } finally {
    isPublishing.value = false;
  }
};

onMounted(() => {
  loadSae();
});
</script>

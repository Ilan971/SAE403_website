<template>
  <div class="space-y-6 relative max-w-7xl mx-auto py-4">
    <!-- Header -->
    <div class="sm:flex sm:items-center sm:justify-between mb-8">
      <div>
        <div class="flex items-center gap-4 mb-3">
          <router-link to="/student/dashboard" class="text-blue-500 hover:text-blue-400 flex items-center text-sm font-medium transition-colors">
            <svg class="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour au tableau de bord
          </router-link>
        </div>
        <h2 class="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <template v-if="!isLoading && sae">
            {{ sae.titre }}
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ml-2 border" 
                  :class="sae.isPublic ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'">
              {{ sae.isPublic ? 'Publique' : 'Privée' }}
            </span>
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30 ml-2">
              Semestre {{ sae.semestre }}
            </span>
          </template>
          <span v-else-if="isLoading" class="h-8 bg-gray-700 rounded w-64 animate-pulse inline-block"></span>
        </h2>
      </div>
    </div>

    <!-- Interface Détaillée -->
    <div v-if="sae && !isLoading" class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Section Info Principale (Gauche, prend 2/3) -->
      <div class="lg:col-span-2 space-y-6">
        <div class="bg-[#242931] shadow-lg border border-gray-700/50 sm:rounded-2xl overflow-hidden relative">
          <div class="px-6 py-5 bg-[#2A313C] border-b border-gray-700/50 flex items-center">
            <svg class="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="text-base font-bold leading-6 text-gray-200">
              Consignes et description du projet
            </h3>
          </div>
          <div class="p-6 text-gray-300 whitespace-pre-wrap leading-relaxed text-[15px]">
            {{ sae.description || 'Aucune description fournie pour ce projet.' }}
          </div>
        </div>

        <!-- Section Documents Associés (Consignes / Ressources uniquement) -->
        <div class="bg-[#242931] shadow-lg border border-gray-700/50 sm:rounded-2xl overflow-hidden relative">
          <div class="px-6 py-5 bg-[#2A313C] border-b border-gray-700/50 flex items-center justify-between">
            <div class="flex items-center">
              <svg class="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <h3 class="text-base font-bold leading-6 text-gray-200">
                Documents / Ressources
              </h3>
            </div>
          </div>
          
          <div class="p-0">
            <ul v-if="referenceDocs.length > 0" class="divide-y divide-gray-700/50">
              <li v-for="doc in referenceDocs" :key="doc.id" class="px-6 py-5 flex items-center justify-between hover:bg-[#2A313C]/50 transition-colors group">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center border"
                       :class="doc.type === 'consigne' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'">
                    <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div class="ml-4">
                    <p class="text-[15px] font-bold text-gray-200">{{ doc.nom }}</p>
                    <div class="flex items-center mt-1">
                      <span class="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-widest" 
                            :class="{
                              'bg-purple-500/20 text-purple-400': doc.type === 'consigne',
                              'bg-green-500/20 text-green-400': doc.type === 'ressource'
                            }">
                        {{ doc.type }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center">
                  <a :href="doc.cheminFichier" target="_blank" class="px-4 py-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg font-bold text-[13px] transition-colors flex items-center">
                    Ouvrir
                    <svg class="h-4 w-4 ml-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </li>
            </ul>
            <div v-else class="px-6 py-10 text-center">
              <p class="text-sm font-medium text-gray-500">Aucun document de référence n'est rattaché à cette SAE.</p>
            </div>
          </div>
        </div>

        <!-- ═══════════════════════════════════════════════════════ -->
        <!-- SECTION DÉPÔT DE FICHIER (RENDU ÉTUDIANT) -->
        <!-- ═══════════════════════════════════════════════════════ -->
        <div class="bg-[#242931] shadow-lg border border-gray-700/50 sm:rounded-2xl overflow-hidden relative">
          <div v-if="isUploading" class="absolute inset-0 bg-[#0A0D14]/60 backdrop-blur-sm z-10 flex items-center justify-center">
            <span class="text-blue-400 font-bold tracking-widest animate-pulse text-sm">ENVOI EN COURS...</span>
          </div>

          <div class="px-6 py-5 bg-[#2A313C] border-b border-gray-700/50 flex items-center justify-between">
            <div class="flex items-center">
              <svg class="h-5 w-5 text-blue-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <h3 class="text-base font-bold leading-6 text-gray-200">Déposer mon travail</h3>
            </div>
            <span v-if="isDeadlinePassed" class="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-500/15 text-red-400 border border-red-500/20">
              <svg class="w-3.5 h-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Date limite dépassée
            </span>
            <span v-else-if="sae.dateEcheance" class="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
              <svg class="w-3.5 h-3.5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              En cours
            </span>
          </div>

          <div class="p-6">
            <!-- Rendu existant -->
            <div v-if="existingSubmission" class="mb-6">
              <div class="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-5">
                <div class="flex items-start justify-between">
                  <div class="flex items-center gap-4">
                    <div class="flex-shrink-0 h-12 w-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                      <svg class="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <p class="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-1">Fichier déposé</p>
                      <p class="text-[15px] font-bold text-gray-200">{{ existingSubmission.nom }}</p>
                      <p class="text-xs text-gray-500 mt-1">Déposé le {{ new Date(existingSubmission.dateDepot).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}</p>
                    </div>
                  </div>
                  <a :href="existingSubmission.cheminFichier" target="_blank" 
                     class="flex-shrink-0 px-4 py-2.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-xl font-bold text-xs transition-all flex items-center gap-2 border border-emerald-500/20 hover:border-emerald-500">
                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    Voir le fichier
                  </a>
                </div>
              </div>
            </div>

            <!-- Note reçue -->
            <div v-if="myNote" class="mb-6">
              <div class="bg-[#1E232B] border border-white/5 rounded-2xl p-5">
                <div class="flex items-center gap-3 mb-4">
                  <div class="flex-shrink-0 h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                    <svg class="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <p class="text-xs font-bold text-amber-400 uppercase tracking-wider">Évaluation reçue</p>
                    <p class="text-xs text-gray-500 mt-0.5">{{ new Date(myNote.dateNotation).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }}</p>
                  </div>
                </div>
                <div class="flex items-end gap-6">
                  <div>
                    <p class="text-4xl font-extrabold text-white tracking-tight">{{ myNote.valeur }}<span class="text-lg text-gray-500 font-bold">/20</span></p>
                  </div>
                  <div v-if="myNote.commentaire" class="flex-1 pl-6 border-l border-white/10">
                    <p class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Commentaire</p>
                    <p class="text-sm text-gray-300 leading-relaxed">{{ myNote.commentaire }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Zone de dépôt -->
            <div>
              <p v-if="existingSubmission" class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                {{ myNote ? 'Le travail a été noté — vous pouvez toujours mettre à jour votre fichier' : 'Remplacer le fichier déposé' }}
              </p>
              <label 
                class="flex flex-col items-center justify-center w-full rounded-2xl cursor-pointer transition-all duration-300 border-2 border-dashed"
                :class="selectedFile 
                  ? 'bg-blue-500/5 border-blue-500/40 hover:border-blue-500/60' 
                  : 'bg-white/[0.02] border-gray-600/50 hover:bg-white/5 hover:border-gray-500'"
                @dragover.prevent="isDragging = true"
                @dragleave.prevent="isDragging = false"
                @drop.prevent="handleDrop"
              >
                <div class="flex flex-col items-center justify-center py-10 px-6">
                  <!-- Pas de fichier sélectionné -->
                  <template v-if="!selectedFile">
                    <div class="h-14 w-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 border border-blue-500/20">
                      <svg class="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                      </svg>
                    </div>
                    <p class="text-sm font-bold text-gray-300 mb-1">Cliquez pour sélectionner un fichier</p>
                    <p class="text-xs text-gray-500">ou glissez-déposez votre fichier ici</p>
                    <p class="text-[10px] text-gray-600 mt-2">PDF, ZIP, DOCX, images... (max. 10 Mo)</p>
                  </template>
                  <!-- Fichier sélectionné -->
                  <template v-else>
                    <div class="h-14 w-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-4 border border-blue-500/20">
                      <svg class="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p class="text-sm font-bold text-blue-400 mb-0.5">{{ selectedFile.name }}</p>
                    <p class="text-xs text-gray-500">{{ formatFileSize(selectedFile.size) }}</p>
                    <p class="text-[11px] text-gray-600 mt-2 underline">Cliquer pour changer de fichier</p>
                  </template>
                </div>
                <input type="file" class="hidden" @change="handleFileSelect" />
              </label>

              <!-- Nom personnalisé + Bouton Envoyer -->
              <div v-if="selectedFile" class="mt-4 space-y-3">
                <div>
                  <label class="block text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-2">Nom du livrable</label>
                  <input type="text" v-model="submissionName" 
                         class="w-full bg-[#1E232B] rounded-xl border border-gray-700 text-white text-sm placeholder-gray-500 px-4 py-3 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors" 
                         placeholder="ex: Livrable final SAE 4.03">
                </div>
                <div class="flex gap-3">
                  <button @click="submitFile" :disabled="isUploading"
                    class="flex-1 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0">
                    <svg v-if="isUploading" class="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <svg v-else class="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
                    {{ isUploading ? 'Envoi en cours...' : (existingSubmission ? 'Remplacer le fichier' : 'Envoyer mon travail') }}
                  </button>
                  <button @click="cancelSelection" type="button"
                    class="px-5 py-3 rounded-xl bg-white/5 text-gray-400 text-sm font-bold hover:bg-white/10 hover:text-gray-300 transition-all border border-white/5">
                    Annuler
                  </button>
                </div>
              </div>

              <!-- Message d'erreur -->
              <div v-if="uploadError" class="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
                <svg class="w-5 h-5 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
                <p class="text-sm text-red-400 font-medium">{{ uploadError }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section Métadonnées (Droite) -->
      <div class="space-y-6">
        <div class="bg-[#242931] shadow-lg border border-gray-700/50 sm:rounded-2xl overflow-hidden">
          <div class="px-6 py-5 bg-[#2A313C] border-b border-gray-700/50 flex items-center">
            <svg class="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 class="text-base font-bold leading-6 text-gray-200">Informations clés</h3>
          </div>
          <div class="p-6 space-y-6">
            <div>
              <span class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Année universitaire</span>
              <span class="text-gray-300 font-bold bg-gray-800 px-3 py-1.5 rounded-lg inline-block border border-gray-700/50">{{ sae.anneeUniversitaire }}</span>
            </div>
            <div class="pt-6 border-t border-gray-700/50">
              <span class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">Date limite de rendu</span>
              <span class="text-white font-bold flex items-center bg-blue-500/10 px-3 py-2 rounded-lg inline-flex border border-blue-500/20">
                <svg class="w-4 h-4 mr-2 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ sae.dateEcheance ? new Date(sae.dateEcheance).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Non définie' }}
              </span>
            </div>
            <!-- Visibilité Toggle -->
            <div class="pt-6 border-t border-gray-700/50">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span class="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Visibilité du Rendu</span>
                  <p class="text-sm text-gray-400 leading-tight">Afficher sur le portfolio public.</p>
                </div>
                <button @click="togglePublish" :disabled="isPublishing" class="relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#242931]" :class="sae.isPublic ? 'bg-emerald-500' : 'bg-gray-700'">
                  <span class="pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out" :class="sae.isPublic ? 'translate-x-7' : 'translate-x-0'"></span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Résumé du statut de rendu -->
        <div class="bg-[#242931] shadow-lg border border-gray-700/50 sm:rounded-2xl overflow-hidden">
          <div class="px-6 py-5 bg-[#2A313C] border-b border-gray-700/50 flex items-center">
            <svg class="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <h3 class="text-base font-bold leading-6 text-gray-200">Statut</h3>
          </div>
          <div class="p-6 space-y-4">
            <!-- Indicateur de dépôt -->
            <div class="flex items-center gap-3">
              <div class="h-8 w-8 rounded-full flex items-center justify-center" 
                   :class="existingSubmission ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-700/50 text-gray-500'">
                <svg v-if="existingSubmission" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01" /></svg>
              </div>
              <div>
                <p class="text-sm font-bold" :class="existingSubmission ? 'text-emerald-400' : 'text-gray-400'">
                  {{ existingSubmission ? 'Travail déposé' : 'En attente de dépôt' }}
                </p>
              </div>
            </div>
            <!-- Indicateur de notation -->
            <div class="flex items-center gap-3">
              <div class="h-8 w-8 rounded-full flex items-center justify-center"
                   :class="myNote ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-700/50 text-gray-500'">
                <svg v-if="myNote" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01" /></svg>
              </div>
              <div>
                <p class="text-sm font-bold" :class="myNote ? 'text-amber-400' : 'text-gray-400'">
                  {{ myNote ? `Noté : ${myNote.valeur}/20` : 'En attente de correction' }}
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
    
    <!-- Erreur / Introuvable -->
    <div v-if="!isLoading && !sae" class="bg-red-500/10 border border-red-500/20 p-5 rounded-xl shadow-sm text-center">
        <p class="text-[15px] font-bold text-red-400">Impossible de charger les détails de cette SAE. Elle est potentiellement non-accessible.</p>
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

// --- Dépôt de fichier ---
const selectedFile = ref(null);
const submissionName = ref('');
const isUploading = ref(false);
const uploadError = ref('');
const isDragging = ref(false);

// --- Note ---
const myNote = ref(null);

// Computed
const referenceDocs = computed(() => {
  if (!sae.value || !sae.value.documents) return [];
  return sae.value.documents.filter(doc => doc.type !== 'rendu');
});

const existingSubmission = computed(() => {
  if (!sae.value || !sae.value.documents || !authStore.user) return null;
  return sae.value.documents.find(doc => doc.type === 'rendu' && doc.userId === authStore.user.id);
});

const isDeadlinePassed = computed(() => {
  if (!sae.value || !sae.value.dateEcheance) return false;
  return new Date(sae.value.dateEcheance) < new Date();
});

// --- Chargement des données ---
const loadSae = async () => {
  try {
    const response = await api.get(`/sae/${route.params.id}`);
    sae.value = response.data.data || response.data;
    // Charger la note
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
    // Pas de note, c'est normal
    myNote.value = null;
  }
};

// --- Gestion du fichier ---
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
    // Si un rendu existe déjà, on le supprime d'abord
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
    
    // Reset
    selectedFile.value = null;
    submissionName.value = '';
    
    // Recharger les données de la SAE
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

// --- Publication ---
const togglePublish = async () => {
  isPublishing.value = true;
  try {
    const response = await api.patch(`/sae/${sae.value.id}/publish`);
    sae.value.isPublic = response.data.isPublic;
    toast.success(sae.value.isPublic ? 'Votre SAE est maintenant affichée sur le portfolio public.' : 'Votre SAE est redevenue privée.');
  } catch (error) {
    console.error('Erreur de publication:', error);
    toast.error('Impossible de modifier la visibilité.');
  } finally {
    isPublishing.value = false;
  }
};

onMounted(() => {
  loadSae();
});
</script>

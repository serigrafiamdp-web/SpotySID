/* RICOS MOD - JAMES SIDPLAYER ONLINE / TEST04
 * Local custom SID playlist. No upload, no persistent storage, no SID engine changes.
 * Original default playlist and engine remain in sidPlayer.js.
 */
(function () {
  'use strict';
  if (!window.sidPlayer || !window.SID) return;

  var player = window.sidPlayer;
  // TEST350: the NEXT SID button uses the existing palette's inverse-ink
  // state while a user-requested N / button NEXT waits for its first audio
  // buffer. No fade or SID synthesis changes.
  var nextSidButton=document.getElementById('nextSid');
  var nextSidPending=false;
  var nextSidWaitForAudio=false;
  function setNextSidPending(pending){
    nextSidPending=!!pending;
    if(!nextSidPending)nextSidWaitForAudio=false;
    if(nextSidButton){
      nextSidButton.setAttribute('aria-pressed',nextSidPending?'true':'false');
      // Explicit visual state shared by keyboard N and physical NEXT click.
      // Do not rely on :active (mouse only) or a fleeting focus state.
      nextSidButton.classList.toggle('rico-next-pending',nextSidPending);
      nextSidButton.setAttribute('aria-label',nextSidPending?
        'NEXT SID — waiting for the next song to start':'NEXT SID');
    }
  }
  if(nextSidButton){
    setNextSidPending(false);
    // Capture runs before the original jQuery NEXT click handler. The
    // keyboard N shortcut calls this same button's click() action.
    nextSidButton.addEventListener('click',function(){
      if(nextSidButton.disabled||!player.sidList||!player.sidList.length)return;
      setNextSidPending(true);
    },true);
  }
  // TEST213: refresh only the Uctumi archive after its canonical Mujer Amante FIX.
  function hvscArchiveUrl(pack){
    return pack==='library/packs/musicians/U/Uctumi.zip'
      ?pack+'?v=test213mujerfix':pack;
  }
  // TEST133: nickname-first display only; original HVSC credit data stays unchanged.
  function formatArtistCredit(value){
    var v=String(value||'').trim(),m=v.match(/^([^()]+?)\s*\(([^()]+)\)$/);
    return m&&m[1].trim()&&m[2].trim()?m[2].trim()+' ('+m[1].trim()+')':v;
  }
  // TEST214: only normalize VISUAL labels from the existing Uctumi catalog.
  // No changes to SID bytes, SID header metadata, playlist references or audio.
  var UCTUMI_DISPLAY_TITLES={"4Kindness.sid":"4Kindness","A_Dog_in_My_Doorstep_short_version.sid":"A Dog in My Doorstep (shortver.)","A_Felicidade.sid":"A Felicidade","A_Simple_Day.sid":"A Simple Day","Amigo.sid":"Amigo","Amor_clasificado.sid":"Amor clasificado","Angels_and_Beans.sid":"Angels and Beans","Another_World_Intro.sid":"Another World Intro","Anxious.sid":"Anxious","Arte_Poetica_Testicular.sid":"Arte Poetica Testicular","Astronomia_Remix.sid":"Astronomia Remix","Balloon_Country_Bursts.sid":"Balloon Country Bursts","Barcoded_People.sid":"Barcoded People","Beautiful_Cruel_World.sid":"Beautiful Cruel World","Broken_and_Fixed.sid":"Broken and Fixed","Bye_bye.sid":"Bye bye","Capybaras_Are_Born.sid":"Capybaras Are Born","Carito.sid":"Carito","Certas_Coisas.sid":"Certas Coisas","Ciiiiid.sid":"Ciiiiid","Cocktail_Blues.sid":"Cocktail Blues","Costumbres_argentinas.sid":"Costumbres argentinas","Courier.sid":"The Courier","Courier_remix.sid":"The Courier (remix)","Crazy_Printer_Intro_Music.sid":"Crazy Printer Intro Music","Cuarentenauta.sid":"Cuarentenauta","Dance_with_the_Ugliest_One.sid":"Dance with the Ugliest One","Dancing_Queen.sid":"Dancing Queen","Der_Computer_Nr_64.sid":"Der Computer Nr. 64","Digger.sid":"Digger","Dinosaurios.sid":"Dinosaurios","Dune_Buggy.sid":"Dune buggy","Elige_tu_propio_Gauchoide_part_1.sid":"Elige tu propio Gauchoide (p. 1)","En_septiembre_fuiste_mia.sid":"En septiembre fuiste mia","Everywhere_I_Go.sid":"Everywhere I Go","Everywhere_I_Go_final.sid":"Everywhere I Go (final)","F600.sid":"F600","Fico_Assim_Sem_Voce.sid":"Fico Assim Sem Você","Fluffy_Resistance.sid":"Fluffy Resistance","Free_Falling.sid":"Free Falling","Free_Hasel.sid":"Free Hasél","Frenetstipated.sid":"Frenetstipated","Full_Contact_Intro.sid":"Full Contact Intro","Generador_Avanzado_de_Placas_Rojas.sid":"Generador Avanzado/Placa Rojas","Get_Witchy.sid":"Get Witchy","Glacial_Heart.sid":"Glacial Heart","Guilty_Retro_Pleasure.sid":"Guilty Retro Pleasure","Hacelo_por_mi.sid":"Hacelo por mi","Helicoid.sid":"Helicoid","Himno_ar.sid":"Himno.ar","Hindrance.sid":"Hindrance","Ideas_del_Culo.sid":"Ideas del Culo","Illusions_are_Lost.sid":"Illusions are Lost","Im_Borg_Unit_6581.sid":"I'm Borg Unit 6581","Intro_Evita.sid":"Intro Evita","Jijiji.sid":"Jijiji","Juana_Azurduy_Reggae_Mix.sid":"Juana Azurduy Reggae Mix","La_Morocha.sid":"La Morocha","Lamento_Boliviano.sid":"Lamento Boliviano","Libertongo.sid":"Libertongo","Loco_un_Poco.sid":"Loco un Poco","Long_Piano.sid":"Long Piano","Love_Profusion_C64_gone_wild.sid":"Love Profusion (C64 gone wild)","Low_Serotonin.sid":"Low Serotonin","Marcha_Imperial_Peronista.sid":"Marcha Imperial Peronista","Mechaboy.sid":"Mechaboy","Menina_Veneno.sid":"Menina Veneno","Miracle_Room.sid":"Miracle Room","Mission_Prostol.sid":"Mission Prostol","Mujer_Amante.sid":"Mujer Amante","Nada_Punk.sid":"Nada Punk","Nothing_Is_Free.sid":"Nothing Is Free","O_Tempo_Nao_Para.sid":"O Tempo Não Para","Paesaggio.sid":"Paesaggio","Pair_of_Lies.sid":"Pair of Lies","Pop_Goes_the_World.sid":"Pop Goes the World","Por_una_cabeza.sid":"Por una cabeza","Power_of_Two_2SID.sid":"Power of Two","Profugos.sid":"Profugos","Pronta_Entrega.sid":"Pronta Entrega","Que_hago_en_Manila.sid":"Que hago en Manila?","Que_tendra_el_petiso.sid":"Qué tendrá el petiso","Radioactive_Tenderness.sid":"Radioactive Tenderness","Robots_Rumble.sid":"Robots Rumble","Rue_de_l_abricot.sid":"Rue de l'abricot","Ryuuju_no_Dengon.sid":"Ryuuju no Dengon","Se_Voce_Jurar.sid":"Se Voce Jurar","Seguir_Viviendo_Sin_Tu_Amor.sid":"Seguir Viviendo Sin Tu Amor","Seminare.sid":"Seminare","Sola_en_los_bares.sid":"Sola en los bares","Souls_Lost_to_Poseidon_2SID.sid":"Souls Lost to Poseidon","Supergeek_to_the_Rescue.sid":"Supergeek to the Rescue","Tocando_fondo.sid":"Tocando fondo","Todos_Juntos_Remix.sid":"Todos Juntos Remix","Un_estate_italiana.sid":"Un'estate italiana","Whistleblower.sid":"Whistleblower","Yasashisa_ni_Tsutsumareta_nara.sid":"Yasashisa ni Tsutsumareta nara","Yo_te_amo.sid":"Yo te amo","Zombie_Calavera_Prologue.sid":"Zombie Calavera Prologue"};
  function normalizeUctumiListDisplay(entry,ref){
    if(!entry||!ref||ref.sidId||
       ref.pack!=='library/packs/musicians/U/Uctumi.zip'||
       !Object.prototype.hasOwnProperty.call(UCTUMI_DISPLAY_TITLES,ref.file))return entry;
    entry.name=UCTUMI_DISPLAY_TITLES[ref.file];
    entry.author='Esteban Palladino (Uctumi)';
    return entry;
  }
  // TEST25: unlock Web Audio at the earliest user gesture, even before the
  // 30-second automatic playlist selection. Never synthesize a fake click.
  function unlockAudioFromGesture() {
    if (!player.audioContext) player.initWebAudio();
    if (player.audioContext && player.audioContext.state === 'suspended') {
      var result=player.audioContext.resume();
      if (result && result.catch) result.catch(function(error){
        console.warn('Browser deferred audio until user interaction:',error);
      });
    }
  }
  document.addEventListener('pointerdown',unlockAudioFromGesture,{capture:true});
  document.addEventListener('keydown',unlockAudioFromGesture,{capture:true});
  var originalList = player.sidList;
  // TEST96: two independent cursor states and soft Web Audio transitions.
  // Current playing SID is never replaced while the volume is fading.
  var selectedLiveIndex=null;
  var queuedLiveIndex=null;
  // TEST369 — RANDOM changes only the next chosen index, NEVER list order.
  // Preselect one destination near the TIMER end; reuse the existing 5s fade.
  var randomSidOn=false,randomSidPlan=null;
  function chooseRandomSidIndex(){
    var list=player.sidList||[],size=list.length;
    if(!size)return -1;
    var current=transitionBusy&&queuedLiveIndex!==null?
      queuedLiveIndex:player.sidListIndex;
    if(current===false||typeof current!=='number'||current<0||current>=size)
      return 0;
    if(size===1)return 0;
    if(randomSidPlan&&randomSidPlan.list===list&&
       randomSidPlan.fromEntry===list[current]){
      var plannedIndex=list.indexOf(randomSidPlan.toEntry);
      if(plannedIndex>=0&&plannedIndex!==current)return plannedIndex;
    }
    // Choose uniformly among all other tracks (avoid immediate repeats).
    var pick=Math.floor(Math.random()*(size-1));
    if(pick>=current)pick++;
    randomSidPlan={list:list,fromEntry:list[current],toEntry:list[pick]};
    return pick;
  }
  function prepareRandomSidAhead(remaining){
    if(!randomSidOn||!player.autoAdvance||!player.isPlaying||
       player.isPaused||transitionBusy||player.autoLoading||
       remaining>10||remaining<=5||player.sidListIndex===false)return;
    var index=chooseRandomSidIndex(),entry=(player.sidList||[])[index];
    if(!entry||!entry._hvscRef||entry.localBytes||!activeReferenceStream)return;
    // Warm a single HVSC SID ahead of AUTO; keep the current SID audible.
    // Network/ZIP work is async, not a synchronous large-list rebuild.
    var stream=activeReferenceStream;
    stream.loadSlot(entry).catch(function(error){
      if(stream===activeReferenceStream)
        console.warn('RANDOM SID preload deferred until fade:',error);
    });
  }
  var followPlayingRowOnce=false;
  // TEST122: avoid rebuilding 1,376 track buttons on each song selection
  // while ScriptProcessor audio needs the main thread for steady playback.
  var largePlaylistStructureRevision=0;
  var largePlaylistPainted=null;
  // TEST348: a long XP list must not block ScriptProcessor audio with
  // synchronous creation of hundreds of row buttons.
  var xpLivePaintSerial=0,xpLivePaintTimer=null,xpLivePaintPending=false;
  var xpLivePaintList=null,xpLivePaintRevision=-1;
  var xpLivePaintShareId='';
  var xpLocalPaintSerial=0,xpLocalPaintTimer=null;
  function xpLongList(count){
    return count>=80&&!!(window.SpotySidLegacy&&window.SpotySidLegacy.enabled);
  }
  // TEST348: the 25 FPS scope from TEST347 drops to its audio-safe 20 FPS
  // for the entire first-load row-build, not just while autoLoading=true.
  window.ricoXpListBusy=function(){
    return xpLivePaintPending||xpLocalPaintTimer!==null;
  };
  var fadeGainNode=null;
  // TEST197: separate song-output gain for Loco un Poco. This lives before
  // the unchanged transition-fade node; no SID samples are modified.
  var trackGainNode=null;
  // TEST100: restore gain only when the FIRST newly rendered SID buffer plays.
  // Doing it inside playSong exposes previously queued ScriptProcessor audio.
  var pendingNewSidUnmute=false;
  // TEST409: expensive playlist/UI work must not steal the first callbacks
  // from ScriptProcessor when a new SID starts.
  var ricoAudioRecoveryUntil=0;
  function ricoDualWindowsVisible(){
    return !!(ricoSecondaryHost||ricoPinnedFirstHost||
      ricoSecondaryPromotion||ricoPinnedReturnPromotion);
  }
  function ricoAudioNeedsHeadroom(){
    return !!(pendingNewSidUnmute||transitionBusy||
      Date.now()<ricoAudioRecoveryUntil);
  }
  // TEST202: if AudioProcessingEvent.playbackTime is unusable, preserve the
  // complete first buffer instead of silently losing its first ~93 ms.
  var openingBufferReplay=null;
  // TEST208: the first 00:00 buffer is held until its output gain has been
  // scheduled at least one audio callback in advance (never truncate attacks).
  var openingReplayTime=null;
  var openingReplayFallbackBlocks=0;
  // TEST205: parallel first-buffer output path, silent at all other times.
  // It shares the existing trackGainNode so Loco un Poco's 2.6x still applies.
  // The previous SID remains protected by the regular fade GainNode.
  var openingGainNode=null;
  // TEST216: master gain AFTER both audio paths. 50% = unity, 100% = 2x.
  var masterGainNode=null,masterVolume=1;
  var audioOutputHookNode=null;
  // TEST206: visible TIMER counts played audio samples down to 00:00.
  // Never use autoElapsedSamples here: AUTO resets it before the 5s fade.
  var countdownElapsedSamples=0;
  var countdownShownSeconds=null;
  var countdownEditing=false;
  var countdownEditOriginal='',countdownEditSongTicket=0;
  // TEST101: detect genuine SID output silence before the fade GainNode.
  // Silence is never inferred from the deliberately reduced master volume.
  var silentSamples=0;
  var silenceAdvanceQueued=false;
  var SILENCE_MIN_PLAY_SECONDS=12;
  var SILENCE_HOLD_SECONDS=2;
  var SILENCE_RMS_THRESHOLD=0.0025;
  var SILENCE_PEAK_THRESHOLD=0.012;
  function resetSilenceDetector(){
    silentSamples=0;
    silenceAdvanceQueued=false;
  }
  function inspectSidOutput(event,wasPlaying){
    // TEST201: silence detection intentionally disabled. AUTO now uses TIMER only.
    // Keep the detector implementation dormant for a possible future opt-in.
    return;
    if(!wasPlaying||transitionBusy||!player.autoAdvance||player.autoLoading||
       player.sidListIndex===false||!player.sidList||player.sidList.length<2){
      silentSamples=0;return;
    }
    // A SID that has explicitly stopped producing samples needs no further fade.
    if(!player.isPlaying){
      scheduleSilenceAdvance('SID ended');
      return;
    }
    if(!player.sampleRate||player.autoElapsedSamples/player.sampleRate<SILENCE_MIN_PLAY_SECONDS){
      silentSamples=0;return;
    }
    var data=event&&event.outputBuffer&&event.outputBuffer.getChannelData(0);
    if(!data||!data.length)return;
    var sum=0,peak=0,n=0;
    for(var i=0;i<data.length;i+=8){
      var sample=data[i],abs=Math.abs(sample);
      if(!Number.isFinite(sample)){silentSamples=0;return;}
      sum+=sample*sample;
      if(abs>peak)peak=abs;
      n++;
    }
    var rms=Math.sqrt(sum/Math.max(1,n));
    if(rms<SILENCE_RMS_THRESHOLD&&peak<SILENCE_PEAK_THRESHOLD)
      silentSamples+=data.length;
    else silentSamples=0;
    if(silentSamples/player.sampleRate>=SILENCE_HOLD_SECONDS)
      scheduleSilenceAdvance('Audio silence detected');
  }
  function scheduleSilenceAdvance(reason){
    if(silenceAdvanceQueued||transitionBusy||!player.autoAdvance||
       player.sidListIndex===false||player.autoLoading)return;
    silenceAdvanceQueued=true;
    var currentTrack=player.sidList[player.sidListIndex];
    // Never change SID data inside the ScriptProcessor audio callback.
    Promise.resolve().then(function(){
      silenceAdvanceQueued=false;
      if(transitionBusy||!player.autoAdvance||player.autoLoading||
         player.sidListIndex===false||player.sidList[player.sidListIndex]!==currentTrack)return;
      silentSamples=0;
      $('#ricoLiveStatus').text(reason+' · AUTO NEXT');
      // TEST200: once real output silence has already been confirmed, skip
      // the otherwise inaudible five-second fade of the outgoing SID.
      // A genuine song end was already immediate; ordinary NEXT/AUTO keeps its fade.
      if(reason==='Audio silence detected'){
        var next=(player.sidListIndex+1)%player.sidList.length;
        requestSidSwitch(next,'silence');
      }else player.nextSid();
    });
  }
  var transitionTimer=null;
  var transitionRecovery=null;
  var transitionAwaitingStart=false;
  var transitionBusy=false;
  var transitionSource=null;
  var transitionGeneration=0;
  // TEST262: a playlist change is a prepared handoff, never an early stop.
  var playlistChangeSerial=0;
  var playlistCommitInProgress=false;
  var playlistStartResolver=null;
  function requestPlaylistChange(){
    var serial=++playlistChangeSerial;
    // A newer playlist choice cancels an unfinished fade, keeping playback
    // audible while the replacement's first SID is prepared.
    if(transitionBusy&&transitionSource==='playlist'&&!playlistCommitInProgress)
      resetSoftTransition(false);
    return serial;
  }
  async function preparePlaylistFirstSid(entry){
    var bridge=window.RicoLftMode;
    var ref=entry&&entry._hvscRef;
    if(!bridge||!ref||!entry.localBytes||
       typeof bridge.eligibleRef!=='function'||!bridge.eligibleRef(ref)||
       typeof bridge.stageNextReference!=='function')return;
    try{
      // Independently warm up the approved reSIDfp engine while the old SID
      // is still audible; this avoids a silent WASM startup after the fade.
      await bridge.stageNextReference(ref,entry.localBytes);
    }catch(error){
      console.warn('Playlist SID warm-up unavailable:',error);
    }
  }
  async function switchToPreparedPlaylist(serial,commit,firstSid){
    if(serial!==playlistChangeSerial)return false;
    // Do not start the five-second fade while ZIP/SID data are still loading.
    // The previous SID continues at full level until the target is ready.
    if(transitionBusy)resetSoftTransition(false);
    await preparePlaylistFirstSid(firstSid);
    if(serial!==playlistChangeSerial)return false;
    if(!player.isPlaying||player.isPaused){
      commit();
      return true;
    }
    player.initWebAudio();
    transitionBusy=true;transitionSource='playlist';
    transitionAwaitingStart=false;queuedLiveIndex=null;
    player.autoLoading=true;
    var generation=++transitionGeneration;
    if(fadeGainNode)rampVolume(FADE_OUT_FLOOR,FADE_OUT_MS);
    $('#ricoLiveStatus').text('NEXT PLAYLIST · fading out');
    await new Promise(function(resolve){setTimeout(resolve,
      fadeGainNode?FADE_OUT_MS:20);});
    // STOP, another NEXT or a more recent playlist selection wins.
    if(serial!==playlistChangeSerial||generation!==transitionGeneration||
       !transitionBusy||transitionSource!=='playlist')return false;
    playlistCommitInProgress=true;
    transitionAwaitingStart=true;
    // Some approved LFT/reSIDfp SIDs begin asynchronously. Keep the new
    // audio muted until the real playSong callback confirms its first frame.
    var startTimeout=null;
    var onStarted=null;
    var started=new Promise(function(resolve){onStarted=resolve;});
    playlistStartResolver=onStarted;
    try{
      commit();
      playlistCommitInProgress=false;
      if(transitionAwaitingStart){
        await Promise.race([started,new Promise(function(resolve,reject){
          startTimeout=setTimeout(function(){
            reject(Error('Next playlist SID did not become ready.'));
          },30000);
        })]);
      }
      return true;
    }catch(error){
      playlistCommitInProgress=false;
      resetSoftTransition(false);
      throw error;
    }finally{
      playlistCommitInProgress=false;
      if(startTimeout!==null)clearTimeout(startTimeout);
      if(playlistStartResolver===onStarted)playlistStartResolver=null;
    }
  }
  // TEST260: AUTO/NEXT may load a new SID while the user is browsing HVSC.
  // The original SID loader must not close Choose A SID for a playlist handoff.
  // Explicit SID selections (source='manual') retain their existing behavior.
  window.ricoKeepBrowseDialogOnPlaybackAdvance=function(){
    return transitionBusy&&
      (transitionSource==='next'||transitionSource==='silence')&&
      !!(player.dialogManager&&player.dialogManager.dialogShown==='chooseSidDialog');
  };
  // TEST203: next SID file is fetched before the fade ends, never advanced.
  var preparedDefaultSid=null;
  // TEST99: equal-power style cosine fade-out, full-volume start for the next SID.
  // Keep the five-second duration to isolate the curve change; no fade-in or gap.
  var FADE_OUT_MS=5000,FADE_OUT_FLOOR=0.005;
  var nativeInitWebAudio=player.initWebAudio;
  player.initWebAudio=function(){
    var response=nativeInitWebAudio.apply(this,arguments);
    // Audio is already generated by the original ScriptProcessor. Attenuate
    // only the final output, leaving SID synthesis and all samples untouched.
    if(!fadeGainNode&&this.audioContext&&this.scriptNode&&
       typeof this.audioContext.createGain==='function'){
      try{
        var node=this.audioContext.createGain();
        node.gain.value=1;
        this.scriptNode.disconnect();
        this.scriptNode.connect(node);
        node.connect(this.audioContext.destination);
        fadeGainNode=node;
      }catch(error){
        console.warn('Soft SID transition unavailable; using direct audio:',error);
        try{this.scriptNode.disconnect();this.scriptNode.connect(this.audioContext.destination);}catch(inner){}
      }
    }
    // TEST197: add an independent fixed-gain stage between the ScriptProcessor
    // and the existing transition GainNode. Do not alter fade scheduling.
    if(fadeGainNode&&!trackGainNode&&this.audioContext&&this.scriptNode&&
       typeof this.audioContext.createGain==='function'){
      try{
        var outputGain=this.audioContext.createGain();
        outputGain.gain.value=1;
        this.scriptNode.disconnect();
        this.scriptNode.connect(outputGain);
        outputGain.connect(fadeGainNode);
        trackGainNode=outputGain;
      }catch(error){
        console.warn('Separate SID output gain unavailable:',error);
        try{
          this.scriptNode.disconnect();
          this.scriptNode.connect(fadeGainNode);
        }catch(inner){}
      }
    }
    // TEST205: parallel gain only for the first new 4096-sample buffer.
    // It is connected AFTER the per-track output gain and BYPASSES the
    // old song's fade node. All other buffers use the ordinary fade path.
    if(fadeGainNode&&!openingGainNode&&this.audioContext&&this.scriptNode&&
       typeof this.audioContext.createGain==='function'){
      try{
        openingGainNode=this.audioContext.createGain();
        openingGainNode.gain.value=0;
        if(trackGainNode)trackGainNode.connect(openingGainNode);
        else this.scriptNode.connect(openingGainNode);
        openingGainNode.connect(this.audioContext.destination);
      }catch(error){
        console.warn('TEST205: first-buffer protection unavailable:',error);
        if(openingGainNode){
          try{openingGainNode.disconnect();}catch(ignore){}
        }
        openingGainNode=null;
      }
    }
    // TEST215: combine both existing output paths before the destination.
    // Preserve TEST208 opening attack and the independent Loco output gain.
    if(fadeGainNode&&!masterGainNode&&this.audioContext&&this.scriptNode&&
       typeof this.audioContext.createGain==='function'){
      var master=null;
      try{
        master=this.audioContext.createGain();
        master.gain.value=masterVolume;
        fadeGainNode.disconnect();
        fadeGainNode.connect(master);
        if(openingGainNode){
          openingGainNode.disconnect();
          openingGainNode.connect(master);
        }
        master.connect(this.audioContext.destination);
        masterGainNode=master;
      }catch(error){
        console.warn('SpotySid master volume unavailable:',error);
        // Restore the existing path if master setup fails.
        try{fadeGainNode.disconnect();fadeGainNode.connect(this.audioContext.destination);}catch(ignore){}
        if(openingGainNode)
          try{openingGainNode.disconnect();openingGainNode.connect(this.audioContext.destination);}catch(ignore){}
        if(master)try{master.disconnect();}catch(ignore){}
      }
    }
    // ScriptProcessor queues output ahead of the audible playhead. Hook its
    // existing renderer without changing any SID samples or synthesis logic.
    if(this.scriptNode&&this.scriptNode!==audioOutputHookNode){
      var priorRenderer=this.scriptNode.onaudioprocess;
      if(typeof priorRenderer==='function'){
        this.scriptNode.onaudioprocess=function(event){
          var wasPlaying=!!player.isPlaying;
          var output=event&&event.outputBuffer&&event.outputBuffer.getChannelData(0);
          var deliveredSongSamples=true;
          if(openingBufferReplay){
            // The 00:00 PCM block is always replayed in an output slot whose
            // gain was armed during an EARLIER callback, not inside this one.
            // If the main thread is late, hold it and render only silence.
            var slot=Number(event&&event.playbackTime);
            var tooEarly=openingReplayTime!==null&&Number.isFinite(slot)&&
              slot>0&&slot+0.0005<openingReplayTime;
            if(openingReplayFallbackBlocks>0||tooEarly){
              if(openingReplayFallbackBlocks>0)openingReplayFallbackBlocks--;
              if(output)output.fill(0);
              deliveredSongSamples=false;
            }else if(output&&output.length===openingBufferReplay.length){
              output.set(openingBufferReplay);
              openingBufferReplay=null;
              openingReplayTime=null;
            }else{
              openingBufferReplay=null;
              openingReplayTime=null;
              priorRenderer.call(this,event);
            }
          }else priorRenderer.call(this,event);
          inspectSidOutput(event,wasPlaying);
          if(!pendingNewSidUnmute){
            // The first complete NEW SID buffer has left the opening gate.
            // Clear the N highlight here, not early at the 5s fade boundary.
            if(nextSidWaitForAudio&&wasPlaying&&!player.isPaused&&
               deliveredSongSamples&&!openingBufferReplay)
              setNextSidPending(false);
            if(wasPlaying&&!player.isPaused&&deliveredSongSamples){
              countdownElapsedSamples+=(event&&event.outputBuffer&&event.outputBuffer.length)||0;
              renderCountdownTimer(false);
            }
            return;
          }
          pendingNewSidUnmute=false;
          if(!fadeGainNode||!player.audioContext)return;
          // TEST208: capture the ENTIRE incoming buffer first, output silence
          // in this slot, and schedule full output gain for a FUTURE slot.
          // This prevents a late ScriptProcessor callback from hiding the
          // first kick before setValueAtTime() can take effect.
          var context=player.audioContext,now=context.currentTime;
          var length=event&&event.outputBuffer&&event.outputBuffer.length||4096;
          var sampleRate=player.sampleRate||context.sampleRate||44100;
          var duration=length/sampleRate;
          if(!output||!output.length){
            restoreFullVolume();
            return;
          }
          openingBufferReplay=new Float32Array(output);
          output.fill(0);
          var firstEventTime=Number(event&&event.playbackTime);
          var hasClock=Number.isFinite(firstEventTime)&&firstEventTime>0;
          var start=hasClock?firstEventTime+duration:now+2*duration;
          // At least two Web Audio render quanta of scheduling headroom.
          var safeAt=now+Math.max(0.012,256/sampleRate);
          if(hasClock&&start<=safeAt)
            start+=Math.max(1,Math.ceil((safeAt-start)/duration))*duration;
          openingReplayTime=hasClock?start:null;
          openingReplayFallbackBlocks=hasClock?0:1;
          var gain=fadeGainNode.gain,end=start+duration;
          gain.cancelScheduledValues(now);
          gain.setValueAtTime(FADE_OUT_FLOOR,now);
          if(openingGainNode){
            var first=openingGainNode.gain;
            first.cancelScheduledValues(now);
            first.setValueAtTime(0,now);
            first.setValueAtTime(1-FADE_OUT_FLOOR,start);
            first.setValueAtTime(0,end);
            gain.setValueAtTime(1,end);
          }else gain.setValueAtTime(1,start);
        };
        audioOutputHookNode=this.scriptNode;
      }
    }
    return response;
  };
  // TEST216: the actual triangular surface handles mouse/touch dragging.
  // Level is painted with a clipped linear gradient (not an invalid var/calc
  // polygon), and is therefore visibly emptied as the volume goes down.
  (function setupMasterVolume(){
    var range=document.getElementById('ricoMasterVolume');
    var wrap=document.getElementById('ricoMasterVolumeControl');
    var triangle=wrap&&wrap.querySelector('.rico-volume-triangle');
    if(!range||!wrap||!triangle)return;
    var dragging=false;
    function applyVolume(value){
      var percent=Math.round(Math.max(0,Math.min(100,Number(value)||0)));
      range.value=String(percent);
      // 50% is standard original output; 100% gives up to +6dB boost.
      // Independent of track-specific gain, SID registers and fade-out.
      masterVolume=2*percent/100;
      // TEST323: visual height follows master gain, but never collapses to
      // zero. At 0% the wave stays minimally visible; 50% keeps its original
      // height and 100% tests twice the original height. Audio can still mute.
      player.scopeVisualGain=Math.max(0.06,masterVolume);
      wrap.style.setProperty('--rico-volume-level',percent+'%');
      range.setAttribute('aria-valuetext',percent+'%');
      // Do not create an AudioContext on page load. A real PLAY or user
      // gesture sets it up; reconnect only if a ScriptProcessor already exists.
      if(!masterGainNode&&player.scriptNode&&typeof player.initWebAudio==='function')
        player.initWebAudio();
      if(masterGainNode&&player.audioContext){
        var param=masterGainNode.gain,now=player.audioContext.currentTime;
        var previous=Number(param.value);
        if(!Number.isFinite(previous))previous=masterVolume;
        param.cancelScheduledValues(now);
        param.setValueAtTime(previous,now);
        param.linearRampToValueAtTime(masterVolume,now+0.012);
      }
    }
    function applyPointer(event){
      var rect=triangle.getBoundingClientRect();
      if(!rect.width)return;
      applyVolume(100*(event.clientX-rect.left)/rect.width);
    }
    triangle.addEventListener('pointerdown',function(event){
      if(event.button!==undefined&&event.button!==0)return;
      dragging=true;
      event.preventDefault();
      if(triangle.setPointerCapture)triangle.setPointerCapture(event.pointerId);
      applyPointer(event);
    });
    triangle.addEventListener('pointermove',function(event){
      if(dragging)applyPointer(event);
    });
    function endPointer(event){
      if(!dragging)return;
      dragging=false;
      if(triangle.hasPointerCapture&&triangle.hasPointerCapture(event.pointerId))
        triangle.releasePointerCapture(event.pointerId);
    }
    triangle.addEventListener('pointerup',endPointer);
    triangle.addEventListener('pointercancel',endPointer);
    range.addEventListener('input',function(){applyVolume(range.value);});
    applyVolume(range.value);
  })();
  // Only the narrowly approved SID bridge uses this; all other tracks run
  // at unity gain. This function never changes the transition-fade node.
  player.ricoSetTrackOutputGain=function(value){
    var gain=Number(value);
    if(!Number.isFinite(gain)||gain<0||!trackGainNode||!player.audioContext)return false;
    var param=trackGainNode.gain,now=player.audioContext.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(gain,now);
    return true;
  };
  function rampVolume(target,milliseconds){
    if(!fadeGainNode||!player.audioContext)return;
    var param=fadeGainNode.gain;
    var now=player.audioContext.currentTime;
    var current=Math.max(0,Math.min(1,Number(param.value)||0));
    if(typeof param.cancelAndHoldAtTime==='function')param.cancelAndHoldAtTime(now);
    else param.cancelScheduledValues(now);
    // DJ-style equal-power fade: 0%, 25%, 50%, 75%, 100% of the fade
    // correspond approximately to 100%, 92%, 71%, 38%, 0.5% gain.
    // This stays perceptibly louder through the first half than a linear ramp.
    var points=129,curve=new Float32Array(points);
    for(var i=0;i<points;i++){
      var fraction=i/(points-1);
      curve[i]=target+(current-target)*Math.cos(fraction*Math.PI/2);
    }
    var duration=Math.max(0.005,milliseconds/1000);
    if(typeof param.setValueCurveAtTime==='function'){
      param.setValueCurveAtTime(curve,now+0.001,duration-0.001);
    }else{
      param.setValueAtTime(current,now);
      for(var j=1;j<points;j++)
        param.linearRampToValueAtTime(curve[j],now+duration*j/(points-1));
    }
  }
  function restoreFullVolume(){
    if(!player.audioContext)return;
    var now=player.audioContext.currentTime;
    if(openingGainNode){
      openingGainNode.gain.cancelScheduledValues(now);
      openingGainNode.gain.setValueAtTime(0,now);
    }
    if(!fadeGainNode)return;
    fadeGainNode.gain.cancelScheduledValues(now);
    fadeGainNode.gain.setValueAtTime(1,now);
  }
  function resetSoftTransition(resetSelection){
    randomSidPlan=null;
    // STOP, cancel, failed load and playlist replacements must never leave
    // NEXT highlighted after the requested transition is abandoned.
    setNextSidPending(false);
    var keepPlaylistHandoff=playlistCommitInProgress&&
      transitionSource==='playlist';
    resetSilenceDetector();
    transitionGeneration++;
    if(transitionTimer!==null){clearTimeout(transitionTimer);transitionTimer=null;}
    if(transitionRecovery!==null){clearTimeout(transitionRecovery);transitionRecovery=null;}
    if(transitionBusy&&!transitionAwaitingStart)player.autoLoading=false;
    transitionBusy=keepPlaylistHandoff;
    transitionAwaitingStart=keepPlaylistHandoff;
    pendingNewSidUnmute=false;
    openingBufferReplay=null;
    openingReplayTime=null;
    openingReplayFallbackBlocks=0;
    queuedLiveIndex=null;
    transitionSource=keepPlaylistHandoff?'playlist':null;
    preparedDefaultSid=null;
    if(!keepPlaylistHandoff&&window.RicoLftMode&&
       typeof window.RicoLftMode.cancelStagedNext==='function')
      window.RicoLftMode.cancelStagedNext();
    if(resetSelection){
      selectedLiveIndex=null;followPlayingRowOnce=false;
      $('#ricoLivePlaylistItems').scrollTop(0);
    }
    if(!keepPlaylistHandoff)restoreFullVolume();
  }
  var originalPlaySong=player.playSong;
  player.playSong=function(){
    randomSidPlan=null;
    // TEST206: a new subtune/track starts its own full countdown at 00:00.
    countdownElapsedSamples=0;
    countdownShownSeconds=null;
    // A new tune must never replay the previous tune's held opening.
    openingBufferReplay=null;
    openingReplayTime=null;
    openingReplayFallbackBlocks=0;
    resetSilenceDetector();
    var result=originalPlaySong.apply(this,arguments);
    // Keep ZIP metadata and other nonessential work away from the attack.
    ricoAudioRecoveryUntil=Date.now()+1800;
    // TEST199: the active SID/subtune chooses its initial TIMER value.
    selectTentativeSidTimer();
    if(transitionAwaitingStart){
      var wasPlaylistHandoff=transitionSource==='playlist';
      transitionAwaitingStart=false;transitionBusy=false;queuedLiveIndex=null;
      if(transitionRecovery!==null){clearTimeout(transitionRecovery);transitionRecovery=null;}
      // TEST100: hold the outgoing SID at its near-zero gain until the actual
      // incoming audio buffer reaches the speaker. No fade-in and no delay.
      if(fadeGainNode&&audioOutputHookNode===player.scriptNode)
        pendingNewSidUnmute=true;
      else restoreFullVolume();
      if(transitionSource==='next'||transitionSource==='silence')followPlayingRowOnce=true;
      // The switch is committed, but an XP ScriptProcessor may still have
      // queued audio from before the switch. Keep NEXT highlighted until the
      // new SID's first complete output buffer is delivered.
      if(nextSidPending){
        nextSidWaitForAudio=!!(audioOutputHookNode&&
          audioOutputHookNode===player.scriptNode);
        if(!nextSidWaitForAudio)setNextSidPending(false);
      }
      transitionSource=null;
      renderPlaybackStatus();
      if(wasPlaylistHandoff&&playlistStartResolver){
        var confirmPlaylistStart=playlistStartResolver;
        playlistStartResolver=null;
        confirmPlaylistStart(true);
      }
    }
    return result;
  };
  function performSidSwitch(index){
    if(customActive)loadCustomIndex(index);
    else{
      var item=originalList[index];
      if(!item)return;
      player.sidListIndex=index;
      // TEST203: the native SID still starts at its own first PCM sample.
      // Avoid a network request only AFTER the fade boundary.
      var prepared=preparedDefaultSid;
      preparedDefaultSid=null;
      if(prepared&&prepared.index===index&&prepared.bytes)
        player.loadSIDData(prepared.bytes);
      else player.loadSID('sids/'+item.file);
      player.setPath(item.id);
      player.initFileSelection();
      renderPlaybackStatus();
    }
  }
  function prepareSidDuringFade(index,entry,generation){
    if(customActive&&entry&&entry._hvscRef){
      var bridge=window.RicoLftMode;
      preparedDefaultSid=null;
      // Only the approved LFT and Loco routes can be pre-rendered.
      if(!bridge||typeof bridge.stageNextReference!=='function')return;
      function stage(){
        if(generation!==transitionGeneration||!transitionBusy||
           queuedLiveIndex!==index||!customActive||!entry.localBytes)return;
        Promise.resolve(bridge.stageNextReference(entry._hvscRef,entry.localBytes))
          .catch(function(error){console.warn('TEST203 SID stage unavailable:',error);});
      }
      if(entry.localBytes){stage();return;}
      if(activeReferenceStream){
        var stream=activeReferenceStream;
        stream.loadSlot(entry).then(function(){
          if(activeReferenceStream===stream)stage();
        }).catch(function(error){
          if(generation===transitionGeneration)
            $('#ricoLiveStatus').text('Cannot prepare SID: '+error.message);
        });
      }
      return;
    }
    if(window.RicoLftMode&&typeof window.RicoLftMode.cancelStagedNext==='function')
      window.RicoLftMode.cancelStagedNext();
    preparedDefaultSid=null;
    if(customActive||!entry||!entry.file)return;
    var state={index:index,bytes:null};
    preparedDefaultSid=state;
    fetch('sids/'+entry.file).then(function(response){
      if(!response.ok)throw Error('SID fetch '+response.status);
      return response.arrayBuffer();
    }).then(function(buffer){
      if(preparedDefaultSid!==state||generation!==transitionGeneration)return;
      state.bytes=new Uint8Array(buffer);
    }).catch(function(error){
      if(preparedDefaultSid===state)
        console.warn('TEST203: native SID prefetch unavailable; using original loader:',error);
    });
  }
  function prepareSidWithAudioHeadroom(index,entry,generation,playing){
    // TEST344 XP only: arm the original 5s fade immediately, then allow
    // one 8192-sample audio callback before expensive ZIP/SID preparation.
    // Stale NEXT requests are discarded by generation and selected index.
    if(!(playing&&window.SpotySidLegacy&&window.SpotySidLegacy.enabled)){
      prepareSidDuringFade(index,entry,generation);
      return;
    }
    setTimeout(function(){
      if(generation!==transitionGeneration||!transitionBusy||
         queuedLiveIndex!==index)return;
      prepareSidDuringFade(index,entry,generation);
    },250);
  }
  function requestSidSwitch(index,source,forceRestart){
    // TEST384: MIC restarts a playing SID through the SAME fade+prepare
    // transition as regular PLAY/NEXT, never by calling playSong directly.
    forceRestart=!!forceRestart;
    var list=player.sidList||[];
    if(index<0||index>=list.length)return;
    var entry=list[index];
    if(source==='manual')randomSidPlan=null;
    // TEST359: NEXT highlights for a manual playlist row selection too,
    // whether that row is clicked by mouse or activated with Enter.
    // Reject same-song/no-op and handoff-busy requests before highlighting.
    if((source==='manual'||source==='next') &&
       !transitionAwaitingStart &&
       !(index===player.sidListIndex&&!transitionBusy&&player.isPlaying&&!forceRestart))
      setNextSidPending(true);
    // TEST122: on a progressive list, do NOT wait for an unprepared SID
    // before starting the fade. The upcoming SID can decode during the
    // existing five-second fade, with the outgoing audio still playing.
    // Starting the fade after decoding caused an audible hang/repeat on click.
    referenceSwitchSerial++;
    if(source==='manual')selectedLiveIndex=index;
    if(transitionBusy){
      if(transitionAwaitingStart){
        $('#ricoLiveStatus').text('Loading the next SID; select another song once it starts.');
        renderPlaybackStatus();return;
      }
      // Another click changes NEXT without starting another fade or timer.
      if(index===player.sidListIndex){
        resetSoftTransition(false);
        $('#ricoLiveStatus').text('Transition cancelled; current SID continues.');
      }else{
        queuedLiveIndex=index;
        transitionSource=source;
        prepareSidWithAudioHeadroom(index,entry,transitionGeneration,true);
        $('#ricoLiveStatus').text('NEXT: '+(list[index].name||list[index].file||'SID'));
      }
      renderPlaybackStatus();
      return;
    }
    if(index===player.sidListIndex&&player.isPlaying&&!forceRestart){
      renderPlaybackStatus();return;
    }
    player.initWebAudio();
    // If playback was paused or stopped, switch immediately and fade in.
    // TEST200: confirmed silence needs no additional fade; the incoming SID
    // still unmutes on its first rendered audio buffer (TEST100 protection).
    var playing=!!player.isPlaying&&!player.isPaused&&source!=='silence';
    resetSilenceDetector();
    transitionBusy=true;transitionSource=source;queuedLiveIndex=index;
    var generation=++transitionGeneration;
    if(fadeGainNode){
      if(playing)rampVolume(FADE_OUT_FLOOR,FADE_OUT_MS);
      else{fadeGainNode.gain.cancelScheduledValues(player.audioContext.currentTime);
        fadeGainNode.gain.setValueAtTime(0,player.audioContext.currentTime);}
    }
    player.autoLoading=true;
    $('#ricoLiveStatus').text('NEXT: '+(list[index].name||list[index].file||'SID')+
      (playing?' · fading out':' · starting'));
    renderPlaybackStatus();
    // TEST203: asynchronously prepare *bytes and approved reSIDfp engine*
    // while the original SID fades. No playback or seeking of the new SID.
    prepareSidWithAudioHeadroom(index,entry,generation,playing);
    transitionTimer=setTimeout(function(){
      transitionTimer=null;
      if(generation!==transitionGeneration)return;
      var next=queuedLiveIndex;
      transitionAwaitingStart=true;
      player.autoLoading=false;
      // Recovery matters for asynchronously fetched default-game SID files.
      transitionRecovery=setTimeout(function(){
        transitionRecovery=null;
        if(generation!==transitionGeneration||!transitionAwaitingStart)return;
        transitionAwaitingStart=false;transitionBusy=false;queuedLiveIndex=null;
        pendingNewSidUnmute=false;
        player.autoLoading=false;
        setNextSidPending(false);
        restoreFullVolume();
        $('#ricoLiveStatus').text('SID loading took too long; volume restored.');
        renderPlaybackStatus();
      },6000);
      // TEST205: no post-fade hold. The new SID still begins at PCM 00:00,
      // and the opening gate makes its first complete buffer audible.
      function switchWhenReady(){
        if(generation!==transitionGeneration||!transitionAwaitingStart)return;
        try{performSidSwitch(next);}
        catch(error){
          resetSoftTransition(false);
          $('#ricoLiveStatus').text('Could not switch SID: '+error.message);
        }
      }
      var stream=customActive?activeReferenceStream:null;
      var nextEntry=(player.sidList||[])[next];
      if(stream&&nextEntry&&nextEntry._hvscRef&&!nextEntry.localBytes){
        // If decoding outlasts the fade, hold the outgoing gain at its floor
        // until the new SID is ready; don't restore stale/repeated audio.
        stream.loadSlot(nextEntry).then(function(){
          if(activeReferenceStream===stream&&customActive)switchWhenReady();
        }).catch(function(error){
          if(generation!==transitionGeneration)return;
          resetSoftTransition(false);
          $('#ricoLiveStatus').text('Could not load selected SID: '+error.message);
        });
      }else switchWhenReady();
    },playing&&fadeGainNode?FADE_OUT_MS:20);
  }
  // Stop/pause must never leave a pending timer that starts a different track.
  $('#stopButton').on('click',function(){
    resetSoftTransition(false);
    countdownElapsedSamples=0;
    renderCountdownTimer(true);
  });
  $('#playButton').on('click',function(){
    if(transitionBusy&&!player.isPlaying)resetSoftTransition(false);
  });

  var defaultRenderList = player.initFileSelection;
  var defaultNextSid = player.nextSid;
  var defaultPopPath = player.popPath;
  var originalDisplayInfo = player.displaySongInfo;
  var custom = [];
  // TEST73: imported files remain separate from shared/community playback buffers.
  var importedSidEntries = [];
  function renderImportedSidList(){
    var holder=document.getElementById('ricoImportTrackList');
    if(!holder)return;
    var count=document.getElementById('ricoImportTrackCount');
    if(count)count.textContent=importedSidEntries.length+' SID';
    holder.textContent='';
    if(!importedSidEntries.length){
      holder.textContent='No imported SID yet. Use ADD SID FILES or ADD FOLDER.';
      return;
    }
    importedSidEntries.forEach(function(entry,index){
      var row=document.createElement('div');row.className='rico-import-track-row';
      var title=document.createElement('span');
      title.textContent=(index+1)+'. '+(entry.name||entry.file)+' — ' +formatArtistCredit(entry.author||'Unknown');
      row.appendChild(title);
      var del=document.createElement('button');del.type='button';del.textContent='×';
      del.title='Remove from local import draft';del.setAttribute('aria-label','Remove '+entry.name);
      del.addEventListener('click',function(){
        importedSidEntries.splice(index,1);
        renderImportedSidList();
        $('#ricoPlaylistStatus').text(importedSidEntries.length+' SID in local import draft. Save to keep.');
      });
      row.appendChild(del);holder.appendChild(row);
    });
  }
  var customActive = false;
  var importing = false;
  var liveVisible = true; // TEST21: PLAYLIST ON at startup
  var landingPlaylists = true; // TEST22: RICO'S PLAYLISTS, not GAMES, is the initial home view.
  var browserTab = 'community'; // TEST37: browsing tab is independent from active playback source.
  var cancelPendingCommunityStartup = function() {};
  // The title belongs to the playlist currently loaded, not the text being edited.
  var loadedPlaylistTitle = '';
  // TEST32: playlist curator is separate from the artist metadata of each SID.
  var loadedPlaylistCreator = '';
  // TEST63: the loaded public v2 playlist is editable locally until beta-authorized PUT.
  var activePublicPlaylist = null;
  // TEST244: only published/static catalog playlists get portable public URLs.
  // Local files and unPUBLISHED remix drafts cannot be shared by URL.
  var activeSharePlaylistId='';
  // TEST375: SHARE still links to the entire published playlist. Optional
  // 1-based 'track' is the starting song, never a reordered/truncated list.
  function playlistShareUrl(id,trackIndex,karaokeTrack){
    if(typeof id!=='string'||!/^[a-z0-9-]{1,80}$/i.test(id))return '';
    var url=new URL('index.html',window.location.href);
    url.hash='';url.search='';
    url.searchParams.set('playlist',id);
    if(Number.isSafeInteger(trackIndex)&&trackIndex>=0&&trackIndex<2000){
      url.searchParams.set('track',String(trackIndex+1));
      // TEST390: mark only song SHARE links of registered Karaoke SIDs.
      if(karaokeTrack===true)url.searchParams.set('karaoke','1');
    }
    return url.href;
  }
  async function copyPlaylistShareLink(id,trackIndex,confirmationButton,karaokeTrack){
    var url=playlistShareUrl(id,trackIndex,karaokeTrack);
    if(!url)return;
    try{
      if(!navigator.clipboard||typeof navigator.clipboard.writeText!=='function')
        throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      // TEST378: illuminate S only AFTER successful clipboard confirmation.
      // A brief 650ms pulse, never a persistent selected/hover state.
      if(confirmationButton&&confirmationButton.isConnected){
        if(confirmationButton._ricoShareFlashTimer)
          clearTimeout(confirmationButton._ricoShareFlashTimer);
        confirmationButton.classList.add('rico-share-copied');
        confirmationButton._ricoShareFlashTimer=setTimeout(function(){
          confirmationButton.classList.remove('rico-share-copied');
          confirmationButton._ricoShareFlashTimer=null;
        },650);
      }
      $('#ricoLiveStatus').text(Number.isSafeInteger(trackIndex)?
        'Playlist link copied · starts at SID '+(trackIndex+1)+'.':
        'Playlist link copied.');
    }catch(clipboardError){
      // Explicit, selectable URL fallback in browsers without clipboard permission.
      window.prompt('Copy this public playlist link:',url);
    }
  }
  // TEST94: loaded published contributed SID collection; reorder only its references.
  var activePublicCollection = null;
  // TEST170: NO HVSC-only visual subgroups; preserve original SID order.
  var NO_HVSC_COLLECTION_ID='00000000-0000-4000-8000-000000000001';
  // TEST432: temporary display/search quarantine of exactly 104 Thunder imports.
  // D1 remains unchanged. Use SHA-256 IDs, never titles or author text.
  // The 13 RICO + 3 Uctumi uploads are NOT in this set.
  var TEST432_WITHDRAWN_NO_HVSC=new Set([
    '015e0eabc3d174d12523ca768e63c99c264bf66211cd7741ece897fd4c041788',
    '017af28f50f95e6e6bd02ff3b1e6207bba9a1eadccc037c8ffb0f820df325edf',
    '06664f2e5a5d5360c412d487e15f402c8c5cf0d287e7ab88bfcf679914119237',
    '07aedac86d708dd7605dcc7f794e07a9ea67db524d0855e668f9e080b2c87052',
    '0963375c18cfbea80a8b453ad782a5a73733c4d699c2957da681ffa60bdb156c',
    '0b9cd9c042252e280d1494a5e88b639abe08d8256c4452204a4c8b5b29dbe234',
    '0ea53d6fbadfa41d8eebc4969161e4284936f4808352a5db106fecacf46b8fe6',
    '1c0b3008b896f98a07bf675d79d3eee533f0df23bd91c8f1477138ba68fcf904',
    '21c8441f757f70eaa38aee68231b953d1a0614c8e972a2bb1bed69ec79a88b42',
    '25a848d8e2a0c73f38bb8c7c59d7a03fd40ace8b11fb77590fffab297db9b767',
    '26d9a0b0a04778ce88dcc68ea6b09a5c0cb31cf4a650f68245e9e91f0a09e950',
    '271cbb3d99071266b4a008cc8674356b0cf245b06ff578225cc2222b33d987e3',
    '2b073391013cfce1b7a159bacc82cf2a319ce3daf273347a7c62defc6a28f976',
    '2b80e484e0b4be56b1b97830407c4c4fb35bd7d9518f21804e66cd9b46954cff',
    '2e45bb0bafc0504177610d2e41a20edde41509421890e83ff3c36c44e5593890',
    '2eec231b5bdf78dcadba59e4e8b82504565246469af3062991faca99a0f4540d',
    '2f098d39f0771b6119110b56c1860d9223b428d95203808e2520911f594c756c',
    '303334597e136e3c283f7533a02fd745bda52931e7885bf1c2722c9dbd0e17fb',
    '317b2ef80841cfb857a700f0ce407562004b5c3d3c6053b1195dc5c72dc75f54',
    '318c866b89483cebc09ebd1c96a488d802dc2320df29f54138905e3ab87893ce',
    '3238ccbbea1ce662e1b5cd74482300abaf8a32e7293e1a72f55aa38879b5716d',
    '34b4e4f26efa7d22551c6336a38092b4e7b33b85ea034166a6cd0a253573c1e9',
    '359774eefa987c835198d36a66e87e86f7482cc36ed95aee6be9e69e3007f9e6',
    '3dd2c6684bc99b93757398bc9690a3ad3466dae792c81b8835f24281a469fb3b',
    '4cc8d84149f8a076460b8da6cd98fb8aef1a3f00c0ffcf56979c625ae708aa80',
    '4e115e88afde54bcdb898376fc45f169b74fb30c9b4c00f404dca3cac0effa40',
    '50195700ee49526cf95e7b10825662966d4c1a8ae0e7d6fb017cd18f5f2809e1',
    '51c6da9cd708c26681c338f461d65ab8cc4d8d99be364a90dd1fd409b2cb8667',
    '52ffca8fbd5836e51bd7025d6babc51abcd4612e8a456c147c486726ad482978',
    '55302a4f425f8fbc6066545f43d30360ed1cc6ce351e5a532a74cbf628b9f7ed',
    '577ad0656ae26741f7c84a238a75af4c7e621d7cc21b9af2a441cd66e472bcaf',
    '5959ad52ec7b7f75fd5abae76bfa10b8dbc42240d5c74df58dd9ad7da5e7c7b1',
    '5bad525b264ce0368e8f024a7c9e6f9fde9bc64bd8aa7cca8380fc11e2f6810b',
    '5e07d9053c1ff8ae25623a10f0bc1d192cbbd77cbc7dfeb1bb976ab11a9b4a60',
    '5f613377ce114e3705a76c93df1153b355bbef48a3b0e85501f9c7c253ccdee1',
    '627b22e8b01c1cf3fc11343d060ea91f59da3946d2b53f0450b0f7778ea84951',
    '642cbcb2276db6abf45c8f0532f618f100a111418d65c138f608dd88fc45a928',
    '6a17b0c95452162cb66318edc77ee95d35713d15eb0f0aa8a1c430ae8b85dd66',
    '70750faf09963cb6e23753bf10068e6b728e385322bbd66d0d5fd02218220e91',
    '72c9f370a7df2600bd2f50e593fb34734beb179b387d80c0661f1632b72c7b2e',
    '7544dded04de37733a0237d030ae1503ceff31ec151f4ce3c178288d87444d58',
    '766d02cfdbeac4c296aec71fd66b3778400b7fbd96a3ac888aa68c3913a89b15',
    '77f6abb5efd1cddbd420aa1ff83e9fee605a565fd4d3c0760cd3c181732de458',
    '7a1728ea09fb7e3f441799fb18c2233ac8cb5ee5f891013759c7f5f6c5534ac9',
    '7c0d85e034977ce41e6c9537753afcacac31c7c08feb09b28c23090574b8c3d4',
    '7e6e6ad4933f76ef05a024e19c4f5789da30c8d85b4d75d8be3a5b1a5aab5a55',
    '7e92e9521ede458eb72053dd8656a6ae59cda3892efabba0ca0404a2665e1270',
    '811e146924611d16a17ab087ac613eba9bf13efd428ae7e2d38885a75615bfd6',
    '86d7fb4acd91564efe9393e5714516ed89ce63508070db50342745d68aaf478e',
    '8abea2e784f76bd48707b5e62f48623395245246fe3d041260ccbcc88b51fee2',
    '8ca4202aec86409f974b65356f422dcf96ec5dcfddaf755269307d0dca26c48c',
    '8d96f175fea78071ee19be571d1cfc1ad9805a1262249566358e9c0e9a58d96c',
    '930b626d5a048fbf033a705455d7a0371229b8019707d1502eae467481f403b9',
    '9342d22e037ab1ea74c5a58f0d7dfbd65a0136394c03050e70ccd1378be4c004',
    '93da2ebb278632b656b1eed3591d943f39e60648674e808d49475c82c0ad0bd6',
    '948accf921b55df7267a22497455901241bc740962be7b941a35196ea21cff8a',
    '970fe040f9ab002228156013fc7d5504915a755304698abaf1c2946174a2a5c6',
    '9830ab5bfae25cfd3805a7169569e74142a2f15274bb449d0d9b277d0dde7c10',
    '990b1dd8b7eb8e7ec6e83d7a63e8eab6b5f806d5e88625fb15dbede89d366d7a',
    '9efdec33061ed0fe16691965279fdf76a38486f511d8af41da08d7cb9c5181d0',
    '9f771af263e0285301c41ee80bdfa5bd857079d624b7e3a461411b5a61866996',
    'a3a2614f13b58e243d673830d293a03ad7768cced3e95b98008315fde478c460',
    'a3cc46c0e8a79e3c3055621a8b2a937b998e8500971e9943300d4b9eefae52f7',
    'a5ed2b40c97d38f22581983038db53750230c080797ed1886b5e7eaa1aa2831c',
    'aa98ae8febc95ebee2feaaa71ff2078f4f150f8ddf6db89763d8b9843ec4577d',
    'abd86a0f1ebff3fa98f7aeb33f38e58eb0a28b36aa2edd3ff3d4c0c8c284d70c',
    'ac573c2df6705393c9070ed8965a66b8414debc019bd4da4b2b4008c4eb590ef',
    'ae57ef0b2c019ba9914cd949763c757fd52d443224a1a8eed9b80c2e3702fc9b',
    'af33f604ecba70cd5ceb1a87ba8adc5dc0e4ddc098dded4a61cb08f67b9569a1',
    'b018cfeaddaa84e2c43e8f0e59510a7da987b361acfb3a1d4e8dbaa106c7e69a',
    'b465101bf80b45efb88da2f73701291fa7ec7a3d30506bfe6b9a904bf8d10223',
    'b488b0108724cc774f5328025f499589ee9e7dcd5ba67f81023cc7f7ea9873db',
    'b5c00ec578504d45139c98d6092e9acc83266f21ce331928bb233bbef58621f7',
    'b682b20f83fc5a99cbbbde0ce7f301c529701588255c9558576d04cfa9b683d6',
    'b794f861756900da64c7ffcd165284e37c609ccbd19b5c45942aad77f8e23ecb',
    'bc2321eecf86795aac4a86e906068cc938d13bee2c9e6bde7d5461d37fcd30f9',
    'c0276933aef5ece22d712c3d35e195de892cb9168f786db62426bcd997c63550',
    'c2b7869902d0724ebc88fec9e18995c30444fd528ed66643b444e9c6947d2b8d',
    'c70d67aadefad000ffe1e5e9b46e8411fa8475474ed11db917472a73f768ecc6',
    'ca713ef92d6a8273af4f46b94eb208dd7a35235364487ca94064ef8caf75b540',
    'cae84577f4cdc4db5a9c15a8fbf253753088a2adec8af877ecf9d116b099edef',
    'cb77027ea6224d239727f5128e0466b70a9c541e26db091af69e8082ab51efd3',
    'cb9a13b87da9b4de9c905069c604753d40f6bf98a1268a96e5070f8cc5a3b85c',
    'cced4201dc6ff2ea81e6be6b48752b4afd31bc41859ed4a66f64679b967952ed',
    'ce210671dc83403368b888f333dd35e170fc406e6201252b04428fe1f943628f',
    'd33d8dc9167905d3e33943a8e217208d29841599c71d306a509f62bae8db653e',
    'd4cf12ef179f300595b2a655f041f599b4ca6517609e998f1a406c5606191ee5',
    'd50b0e1e4864ae08caea804b9e5239baff8fe04ac1b5b6a910c24fff29a06871',
    'd995f303bce2cc7d57c7171948a17d91a908445c7be2d2f09f25c1442933c510',
    'dbefbc94a21fa7a441adc1a16a09d55f0f79986c536e8e331394c086eedb46c1',
    'dcff9b7bb0e9557b4857875c3241629f57ae45d5626f821f43e147d3bba81fec',
    'e082468c28d12064ef49566d9aeac50c6ae12beccae44524996be28de27c14d3',
    'e5b3d92caa08da9ed632d94359a490e32fd0d8de1f4fd3bedd64f0f6ea0c8e91',
    'e613719abc9e968e84c457f4a41a458bb7a21924376fa61dc269a99a5c908e42',
    'ecf4a6569ce7d6b776c4767222d9a5e499edafa2285f6cac51e64c60aff6e7ff',
    'f55e01264419780420bbb7da33352e0958d7186e439b37331076088ea3cefb87',
    'f6ac6f42e09388ec927b899a464e01f49d5f345b2c6e0f36951cedfe91ea7fc6',
    'f783420de8257a622e007169f4ad9622ddaf9d5541c1fd4cb81860335032c39c',
    'f9b8b0b919a1d4d14720f59a437302cedd8f56204b06cf60cb32ad46ce3de5e3',
    'f9cc0c8a34c504ad7b02bc30f4a71520d4398198880776baca8be1e26ba17f21',
    'f9ef4f64914dd779b9d336e6930c2342130587dedd768cf0f57624198cbc2579',
    'fccbd763872d2af7db2a9c1b294de347a1da8a5001bcd4071122efa3c7ab3f05',
    'fdb02ccb5ddc4f5f92c070fd21dac2965699f08c2b0d05b7b60adc4692dd58e8',
    'fdcc0f123c21f6bc21d8a3bea43dd59abaded7a62a0ef4403ec96683527de8dd'
  ]);
  function test432WithdrawnRef(ref){
    return !!ref&&typeof ref.sidId==='string'&&
      TEST432_WITHDRAWN_NO_HVSC.has(ref.sidId.toLowerCase());
  }
  function test432VisibleTracks(tracks){
    return tracks.filter(function(ref){return !test432WithdrawnRef(ref);});
  }
  function test432ScreenPlaylist(data,index){
    if(!data||data.version!==2||!Array.isArray(data.tracks))
      return {data:data,index:index,hidden:0};
    var tracks=test432VisibleTracks(data.tracks);
    if(tracks.length===data.tracks.length)
      return {data:data,index:index,hidden:0};
    var newIndex=0;
    if(Number.isInteger(index)&&index>=0&&index<data.tracks.length){
      var selected=data.tracks[index];
      if(!test432WithdrawnRef(selected))
        newIndex=Math.max(0,tracks.indexOf(selected));
    }
    return {data:Object.assign({},data,{tracks:tracks}),index:newIndex,
      hidden:data.tracks.length-tracks.length};
  }
  window.RICO_TEST432={version:432,withdrawnCount:TEST432_WITHDRAWN_NO_HVSC.size,
    isWithdrawnSidId:function(id){
      return typeof id==='string'&&TEST432_WITHDRAWN_NO_HVSC.has(id.toLowerCase());
    }};
  // TEST170 FIX1: verified by the curator as one artist. The three
  // SID binaries were archived together on 2026-11-10. Preserve their
  // original header credits; this overrides artist GROUPING only.
  var NO_HVSC_ARTIST_OVERRIDES={
    '72036d4c4426f9284b9e8052c5db916b7a5fb8ea842e0e1b824addb326466899':'Uctumi',
    '0d1bab81f0371a13fab1fbff83adf56485f0a985914a313791f61a5041b982ae':'Uctumi',
    'a6d5e428666d2fab00ad408d02facc9b938c1bab5f148d79653d168f39519860':'Uctumi'
  };
  // TEST95: ranked TOP 100 sources retain their published order and entries.
  var loadedRankedPlaylist=false;
  // TEST132: render ranked releases in the standard floating playlist.
  var activeCsdbRankDisplay=null;
  function resetCsdbRankDisplay(){activeCsdbRankDisplay=null;$('#playButton,#nextSid,#prevSid').prop('disabled',false);}
  // TEST106: source identity for saving editable playlists and REMIX drafts.
  var activeRemixDraftId=null;
  var activeReferenceTracks=null;
  // TEST112: progressive load state for large HVSC reference playlists.
  var activeReferenceStream=null;
  var referenceSwitchSerial=0;
  var activeLocalSavedId=null;
  var activeLocalOrderDirty=false;
  // TEST110: legacy HVSC playlist can be adopted into editable Cloudflare D1.
  // This is a UI catalog identity, not a new SID binary collection.
  var activeCuratedCatalogId=null;
  function isOldSidCurated(){return activeCuratedCatalogId==='old-sid-collection-rico';}
  // TEST93: Resolve historical HVSC source filenames against the real HVSC #85
  // shelf index. Do not guess pack paths or use a filename match alone.
  var embeddedHvscPaths=[];
  var hvscResolveCache=new Map();
  const originalGamesHvscPaths={
    'Arkanoid.sid':'MUSICIANS/G/Galway_Martin/Arkanoid.sid',
    'Bionic_Commando.sid':'MUSICIANS/F/Follin_Tim/Bionic_Commando.sid',
    'Commando.sid':'MUSICIANS/H/Hubbard_Rob/Commando.sid',
    'Cybernoid_II.sid':'MUSICIANS/T/Tel_Jeroen/Cybernoid_II.sid',
    'Delta.sid':'MUSICIANS/H/Hubbard_Rob/Delta.sid',
    'Driller.sid':'MUSICIANS/G/Gray_Matt/Driller.sid',
    'Ghouls_n_Ghosts.sid':'MUSICIANS/F/Follin_Tim/Ghouls_n_Ghosts.sid',
    'IK_plus.sid':'MUSICIANS/H/Hubbard_Rob/IK_plus.sid',
    'Kentilla.sid':'MUSICIANS/H/Hubbard_Rob/Kentilla.sid',
    'Monty_on_the_Run.sid':'MUSICIANS/H/Hubbard_Rob/Monty_on_the_Run.sid',
    'Mutants.sid':'MUSICIANS/G/Gray_Fred/Mutants.sid',
    'Parallax.sid':'MUSICIANS/G/Galway_Martin/Parallax.sid',
    'R-Type.sid':'MUSICIANS/H/Huelsbeck_Chris/R-Type.sid',
    'RoboCop_3.sid':'MUSICIANS/T/Tel_Jeroen/RoboCop_3.sid',
    'Sanxion.sid':'MUSICIANS/H/Hubbard_Rob/Sanxion.sid',
    'Stormlord.sid':'MUSICIANS/B/Bjerregaard_Johannes/Stormlord.sid',
    'Tetris.sid':'MUSICIANS/B/Beben_Wally/Tetris.sid',
    'Last_Ninja.sid':'MUSICIANS/D/Daglish_Ben/Last_Ninja.sid',
    'Last_Ninja_2.sid':'MUSICIANS/G/Gray_Matt/Last_Ninja_2.sid',
    'Turbo_Outrun.sid':'MUSICIANS/T/Tel_Jeroen/Turbo_Outrun.sid',
    'Wizball.sid':'MUSICIANS/G/Galway_Martin/Wizball.sid',
    'Zoids.sid':'MUSICIANS/H/Hubbard_Rob/Zoids.sid'
  };
  async function resolveOriginalHvscPath(originalPath){
    if(typeof originalPath!=='string' || originalPath.length>350 ||
      !/^(?:MUSICIANS|DEMOS)\/[A-Za-z0-9_-]+\/[A-Za-z0-9_./-]+\.sid$/.test(originalPath) ||
      originalPath.includes('..'))throw Error('No verified HVSC source path for this SID.');
    var parts=originalPath.split('/');
    var category=parts[0].toLowerCase(),shelf=parts[1];
    var sectionName=category==='musicians'?parts[2]:shelf;
    var innerFile=parts.slice(category==='musicians'?3:2).join('/');
    if(!innerFile)throw Error('HVSC source filename is missing.');
    var url='library/data/'+category+'-'+shelf.replace(/[^A-Za-z0-9_-]/g,'_')+'.json';
    var indexPromise=hvscResolveCache.get(url);
    if(!indexPromise){
      indexPromise=(async function(){
        var response=await fetch(url);
        if(!response.ok)throw Error('HVSC #85 shelf unavailable ('+response.status+').');
        var data=await response.json();
        if(!data||data.shelf!==shelf||!Array.isArray(data.sections)||
           String(data.category).toLowerCase()!==category)
          throw Error('Invalid HVSC shelf index.');
        return data;
      })();
      hvscResolveCache.set(url,indexPromise);
      if(hvscResolveCache.size>8)hvscResolveCache.delete(hvscResolveCache.keys().next().value);
    }
    var shelfIndex;
    try{shelfIndex=await indexPromise;}
    catch(error){hvscResolveCache.delete(url);throw error;}
    var section=shelfIndex.sections.find(function(x){
      return x.name===sectionName&&!x.virtualArtist&&Array.isArray(x.tracks);
    });
    var entry=section&&section.tracks.find(function(t){return t.file===innerFile;});
    if(!entry)throw Error('Original SID path not found in HVSC #85: '+originalPath);
    var pack=entry.pack||section.pack;
    if(typeof pack!=='string'||!/^library\/packs\/(?:musicians|demos)\/[A-Za-z0-9_./-]+\.zip$/.test(pack)||
       pack.includes('..'))throw Error('Invalid HVSC ZIP reference.');
    return {pack:pack,file:entry.file,title:entry.title||entry.file,
      artist:entry.author||''};
  }

  var communityWriteApi='https://ricos-sid-community.serigrafiamdp.workers.dev';
  var savingCommunityEdits=false;
  function promptBetaKey(){return window.prompt('BETA KEY required to publish permanent changes:');}
  // TEST420: bound read-only Cloudflare checks, so PUBLISH never waits silently.
  async function communityReadWithTimeout(url,ms){
    var controller=new AbortController();
    var timer=setTimeout(function(){controller.abort();},ms||20000);
    try{
      return await fetch(url,{cache:'no-store',signal:controller.signal});
    }catch(error){
      if(error&&error.name==='AbortError')
        throw Error('Cloudflare did not respond within '+Math.round((ms||20000)/1000)+' seconds. No playlist write was attempted by this check.');
      throw Error('Cloudflare connection failed: '+(error&&error.message||error));
    }finally{clearTimeout(timer);}
  }
  async function ensureBetaServerReady(){
    var response=await communityReadWithTimeout(communityWriteApi+'/capabilities',15000);
    if(!response.ok)throw Error('Cloudflare backend unavailable (HTTP '+response.status+'). No public changes made.');
    var data=await response.json();
    if(!data||!data.betaKeyRequired||!['remove-only','metadata-and-delete'].includes(data.editMode)||!data.configured)
      throw Error('Cloudflare beta publication is not configured. Check the existing BETA_EDIT_KEY in the existing Worker; do not create a new token.');
  }



  // TEST383: the handheld MIC is drawn ONLY for registered Karaoke songs.
  // The source file+HVSC pack distinguish covers with identical titles.
  function karaokeAvailableFor(item,ref){
    // TEST428: share one extensible registration check across MIC, SHARE,
    // the player transition, and the upcoming additional Karaoke songs.
    var registry=window.SpotySidKaraoke;
    if(registry&&typeof registry.availableFor==='function')
      return registry.availableFor(item,ref);
    var known=window.SpotySidKaraokeMidi;
    if(!known||!item)return false;
    var origin=ref||item._hvscRef||item;
    if(origin.pack===known.sidPack&&origin.file===known.sidFile)return true;
    return item.file===known.sidFile &&
      /uctumi|palladino/i.test(String(item.author||item.artist||''));
  }
  function escapeFilename(name) {
    return (name || '').replace(/\.[sS][iI][dD]$/, '')
      .replace(/^\s*\d+[\s._-]+/, '').replace(/[_]+/g, ' ').trim();
  }
  function field(bytes, start) {
    var end = Math.min(start + 32, bytes.length), value = '';
    for (var i = start; i < end && bytes[i]; i++) {
      var code = bytes[i];
      value += (code >= 32 && code < 127) ? String.fromCharCode(code) : (code >= 160 ? String.fromCharCode(code) : ' ');
    }
    return value.replace(/\s+/g, ' ').trim();
  }
  function u16(b, n) { return (b[n] << 8) | b[n + 1]; }
  function parseSID(bytes, file) {
    if (bytes.length < 0x76) return null;
    var magic = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
    if (magic !== 'PSID' && magic !== 'RSID') return null;
    var version = u16(bytes, 4), songs = u16(bytes, 0x0e), start = u16(bytes, 0x10);
    if (version < 1 || version > 4 || songs < 1 || songs > 256) return null;
    var title = field(bytes, 0x16) || escapeFilename(file.name) || file.name;
    var author = field(bytes, 0x36) || 'Unknown artist';
    var released = field(bytes, 0x56) || '';
    return {
      id: 'local-' + custom.length,
      name: title, author: author, released: released,
      file: file.name, size: file.size, image: '',
      numSubtunes: songs, startSubtune: Math.max(1, Math.min(songs, start || 1)),
      sidFormat: magic + ' v' + version,
      localBytes: bytes
    };
  }
  function customInfo() {
    if (!customActive) return;
    var entry = player.sidList[player.sidListIndex];
    if (!entry || !entry.localBytes) return;
    var info = $('<div>').css({padding:'5px', color:'#222', fontSize:'11px'});
    $('<strong>').text(entry.name).appendTo(info);
    $('<p>').text('Author: ' + formatArtistCredit(entry.author)).appendTo(info);
    $('<p>').text('Released: ' + (entry.released || 'Not provided')).appendTo(info);
    $('<p>').text('Format: ' + entry.sidFormat).appendTo(info);
    $('<p>').text('Subtunes: ' + entry.numSubtunes + ' / default: ' + entry.startSubtune).appendTo(info);
    $('<p>').text('Duration: not included in PSID/RSID metadata. AUTO uses the configured fallback.').appendTo(info);
    $('#sidInfoContent').empty().append(info);
  }
  player.displaySongInfo = function () {
    originalDisplayInfo.apply(this, arguments);
    customInfo();
    renderLivePlaylist();
  };

  // TEST33: create the credit strip from JS as well, so it remains available
  // when a browser serves an older cached HTML shell.
  function ensureLivePlaylistCredits() {
    var header = document.getElementById('ricoLivePlaylistHeader');
    if (!header) return null;
    var credits = document.getElementById('ricoLivePlaylistCredits');
    if (!credits) {
      credits = document.createElement('div');
      credits.id = 'ricoLivePlaylistCredits';
      credits.setAttribute('aria-label', 'Playlist curator');
      header.insertAdjacentElement('afterend', credits);
    }
    if (!document.getElementById('ricoLivePlaylistCreator')) {
      var curator = document.createElement('span');
      curator.id = 'ricoLivePlaylistCreator';
      credits.appendChild(curator);
    }
    return credits;
  }

  // TEST105: single click moves one slot; double click moves ten slots, never twelve.
  // Wait for the browser's double-click window BEFORE modifying the DOM. Otherwise
  // the first click re-renders the button and a dblclick cannot reach it.
  var REORDER_CLICK_DELAY_MS=420;
  var reorderHint=null;
  function hideReorderHint(){
    if(reorderHint)reorderHint.style.display='none';
  }
  function showReorderHint(event,message){
    if(!reorderHint){
      reorderHint=document.createElement('div');
      reorderHint.id='ricoReorderHint';
      reorderHint.setAttribute('role','tooltip');
      document.body.appendChild(reorderHint);
    }
    reorderHint.textContent=message;
    reorderHint.style.display='block';
    var x=Math.min(event.clientX+12,window.innerWidth-reorderHint.offsetWidth-8);
    var y=Math.min(event.clientY+17,window.innerHeight-reorderHint.offsetHeight-8);
    reorderHint.style.left=Math.max(5,x)+'px';
    reorderHint.style.top=Math.max(5,y)+'px';
  }
  // TEST117: themed hints for playlist action buttons; never invoke the browser's white title tooltip.
  function bindThemedPlaylistHint(button,message){
    button.removeAttr('title');
    button.on('pointerenter pointermove',function(event){
      if(!button.prop('disabled'))showReorderHint(event,message);
    });
    button.on('pointerleave blur',hideReorderHint);
    return button;
  }
  function bindReorderArrows(button,direction,action){
    var word=direction<0?'up':'down';
    var instruction='Single click: move '+word+' 1 position. Double-click: move '+word+' 10 positions.';
    // TEST113: custom themed hint is shown by showReorderHint; avoid native browser title tooltip.
    button.removeAttr('title')
      .attr('aria-label',instruction);
    var pending=null;
    button.on('click',function(event){
      event.preventDefault();
      event.stopPropagation();
      if(event.detail>=2){
        if(pending!==null){clearTimeout(pending);pending=null;}
        return;
      }
      if(pending!==null)clearTimeout(pending);
      pending=setTimeout(function(){
        pending=null;hideReorderHint();action(direction);
      },REORDER_CLICK_DELAY_MS);
    });
    button.on('dblclick',function(event){
      event.preventDefault();
      event.stopPropagation();
      if(pending!==null){clearTimeout(pending);pending=null;}
      hideReorderHint();action(direction*10);
    });
    button.on('pointerenter pointermove',function(event){
      if(!button.prop('disabled'))showReorderHint(event,instruction);
    });
    button.on('pointerleave blur',hideReorderHint);
    return button;
  }
  function insertAt(array,from,to){
    array.splice(to,0,array.splice(from,1)[0]);
  }
  // TEST247: a checkbox is attached to each loaded SID entry (not an index).
  // Its identity survives reordering, while old selections from another
  // playlist cannot accidentally modify that new list.
  var batchSelectedSids=new Set();
  var batchActionBusy=false;
  function checkedSidIndices(){
    var list=player.sidList||[],available=new Set(list),indices=[];
    batchSelectedSids.forEach(function(item){
      if(!available.has(item))batchSelectedSids.delete(item);
    });
    list.forEach(function(item,i){if(batchSelectedSids.has(item))indices.push(i);});
    return indices;
  }
  function clearCheckedSids(){
    batchSelectedSids.clear();
    updateCheckedSidCount();
  }
  function updateCheckedSidCount(){
    var n=checkedSidIndices().length,list=player.sidList||[];
    $('#ricoLiveCount').text('('+(activeCsdbRankDisplay
      ?activeCsdbRankDisplay.items.length:list.length)+
      (n?' · '+n+' CHECKED':'')+')');
  }
  function updateBatchArrowAvailability(){
    var bulk=checkedSidIndices().length>0;
    // Existing ranked/published constraints remain unchanged. The first
    // row's single UP may be disabled, yet a checked selection below it
    // should still be movable using that button.
    document.querySelectorAll('#ricoLivePlaylistItems .rico-live-move').forEach(function(button){
      if(loadedRankedPlaylist||savingCommunityEdits)return;
      button.disabled=!bulk&&button.dataset.singleDisabled==='true';
    });
  }
  function permuteCheckedIndices(length,selected,delta,groups){
    var order=Array.from({length:length},function(_,i){return i;});
    var picked=new Set(selected);
    if(!delta||!selected.length)return order;
    var moveSlots=function(slots){
      var ids=slots.map(function(index){return order[index];});
      for(var step=0;step<Math.abs(delta);step++){
        var changed=false;
        if(delta<0){
          for(var i=1;i<ids.length;i++){
            if(picked.has(ids[i])&&!picked.has(ids[i-1])){
              var t=ids[i-1];ids[i-1]=ids[i];ids[i]=t;changed=true;
            }
          }
        }else{
          for(var j=ids.length-2;j>=0;j--){
            if(picked.has(ids[j])&&!picked.has(ids[j+1])){
              var t2=ids[j+1];ids[j+1]=ids[j];ids[j]=t2;changed=true;
            }
          }
        }
        if(!changed)break;
      }
      slots.forEach(function(index,k){order[index]=ids[k];});
    };
    if(groups&&groups.length){
      groups.forEach(function(group){moveSlots(group.indices);});
    }else{
      moveSlots(order.map(function(_,i){return i;}));
    }
    return order;
  }
  function bulkMoveCheckedSids(step){
    if((activePublicCollection&&activePublicCollection.test432ReadOnly)||
       (activePublicPlaylist&&activePublicPlaylist.test432ReadOnly))return;
    var indices=checkedSidIndices();
    if(!indices.length||!customActive||loadedRankedPlaylist||savingCommunityEdits||
       batchActionBusy||!Number.isInteger(step))return;
    var size=custom.length;
    var groups=buildNoHvscArtistGroups(custom);
    var permutation=permuteCheckedIndices(size,indices,step,groups);
    if(permutation.every(function(oldIndex,newIndex){return oldIndex===newIndex;}))return;
    var inverse=new Array(size);
    permutation.forEach(function(oldIndex,newIndex){inverse[oldIndex]=newIndex;});
    // Reorder every parallel array using the SAME permutation once; never
    // regenerate a thousand-row playlist for each individual selected SID.
    function reorder(array){
      if(!array||array.length!==size)return;
      var old=array.slice();
      array.splice.apply(array,[0,array.length].concat(
        permutation.map(function(i){return old[i];})));
    }
    // Reordering is metadata-only: do NOT reset the current SID or fade.
    reorder(custom);reorder(embeddedHvscPaths);reorder(activeReferenceTracks);
    if(activePublicPlaylist&&activePublicPlaylist.tracks.length===size){
      reorder(activePublicPlaylist.tracks);activePublicPlaylist.dirtyOrder=true;
    }
    if(activePublicCollection&&activePublicCollection.tracks.length===size){
      reorder(activePublicCollection.tracks);activePublicCollection.dirtyOrder=true;
    }
    if(!activePublicPlaylist&&!activePublicCollection)activeLocalOrderDirty=true;
    function cursor(value){return typeof value==='number'?inverse[value]:value;}
    player.sidListIndex=cursor(player.sidListIndex);
    selectedLiveIndex=cursor(selectedLiveIndex);
    queuedLiveIndex=cursor(queuedLiveIndex);
    largePlaylistStructureRevision++;
    if(activeRemixDraftId&&activeReferenceTracks&&activeReferenceTracks.length===size){
      var draft=remixDrafts.find(function(d){return d.id===activeRemixDraftId;});
      if(draft){
        var byKey=new Map(draft.tracks.map(function(track){
          return [remixRefKey(track),track];
        }));
        var consumed=new Set(),ordered=[];
        activeReferenceTracks.forEach(function(ref){
          var key=remixRefKey(ref);
          if(byKey.has(key)&&!consumed.has(key)){
            ordered.push(byKey.get(key));consumed.add(key);
          }
        });
        draft.tracks.forEach(function(track){
          var key=remixRefKey(track);
          if(!consumed.has(key)){ordered.push(track);consumed.add(key);}
        });
        draft.tracks=ordered;
        activeLocalOrderDirty=false;
        preserveRemixes();renderRemixes();
      }
    }
    renderLivePlaylist();
    $('#ricoLiveStatus').text(indices.length+' SID moved '+(step<0?'up':'down')+
      ' · '+(activePublicPlaylist?'REPUBLISH to publish':'SAVE to keep changes'));
  }
  function bulkRemoveCheckedSids(){
    var indices=checkedSidIndices();
    if(!indices.length||!customActive||loadedRankedPlaylist||savingCommunityEdits||
       activePublicCollection||batchActionBusy)return;
    var size=custom.length,removed=new Set(indices);
    var oldCurrent=typeof player.sidListIndex==='number'?player.sidListIndex:-1;
    var currentRemoved=removed.has(oldCurrent);
    var remaining=[],remap=new Array(size),dest=0;
    for(var i=0;i<size;i++){
      if(removed.has(i)){remap[i]=-1;continue;}
      remap[i]=dest++;remaining.push(i);
    }
    var removedRefs=activeReferenceTracks&&activeReferenceTracks.length===size
      ?indices.map(function(i){return activeReferenceTracks[i];}):[];
    function filterParallel(array){
      if(!array||array.length!==size)return;
      var copy=array.slice();
      array.splice.apply(array,[0,array.length].concat(
        remaining.map(function(i){return copy[i];})));
    }
    resetSoftTransition(false);
    filterParallel(custom);filterParallel(embeddedHvscPaths);
    filterParallel(activeReferenceTracks);
    if(activePublicPlaylist&&activePublicPlaylist.tracks.length===size){
      filterParallel(activePublicPlaylist.tracks);
      activePublicPlaylist.dirtyOrder=true;
    }else if(!activePublicPlaylist)activeLocalOrderDirty=true;
    if(activeRemixDraftId&&removedRefs.length){
      var draft=remixDrafts.find(function(d){return d.id===activeRemixDraftId;});
      if(draft){
        var removing=new Set(removedRefs.map(remixRefKey));
        draft.tracks=draft.tracks.filter(function(ref){
          return !removing.has(remixRefKey(ref));
        });
        preserveRemixes();renderRemixes();
      }
    }
    batchSelectedSids.clear();
    largePlaylistStructureRevision++;
    selectedLiveIndex=typeof selectedLiveIndex==='number'&&remap[selectedLiveIndex]>=0
      ?remap[selectedLiveIndex]:null;
    queuedLiveIndex=typeof queuedLiveIndex==='number'&&remap[queuedLiveIndex]>=0
      ?remap[queuedLiveIndex]:null;
    if(!custom.length){
      player.isPlaying=false;player.isPaused=false;player.sidListIndex=false;
      player.initFileSelection();
    }else if(currentRemoved){
      var newIndex=remaining.findIndex(function(i){return i>oldCurrent;});
      if(newIndex<0)newIndex=remaining.length-1;
      loadCustomIndex(newIndex);
    }else{
      if(oldCurrent>=0)player.sidListIndex=remap[oldCurrent];
      player.initFileSelection();
    }
    renderLivePlaylist();
    $('#ricoLiveStatus').text(indices.length+' SID removed from current selection · '+
      (activePublicPlaylist?'REPUBLISH to publish changes':'SAVE to keep changes'));
  }
  function relocateCursor(cursor,from,to){
    if(typeof cursor!=='number')return cursor;
    if(cursor===from)return to;
    if(from<to&&cursor>from&&cursor<=to)return cursor-1;
    if(from>to&&cursor>=to&&cursor<from)return cursor+1;
    return cursor;
  }
  // TEST94/105: reorder without restarting SID or losing metadata/reference sync.
  function moveLiveSong(index,step){
    if((activePublicCollection&&activePublicCollection.test432ReadOnly)||
       (activePublicPlaylist&&activePublicPlaylist.test432ReadOnly))return;
    if(!customActive||loadedRankedPlaylist||savingCommunityEdits||index<0||index>=custom.length)return;
    var destination=Math.max(0,Math.min(custom.length-1,index+step));
    if(destination===index)return;
    insertAt(custom,index,destination);
    largePlaylistStructureRevision++;
    if(embeddedHvscPaths.length===custom.length)
      insertAt(embeddedHvscPaths,index,destination);
    if(activePublicPlaylist&&activePublicPlaylist.tracks.length===custom.length){
      insertAt(activePublicPlaylist.tracks,index,destination);
      activePublicPlaylist.dirtyOrder=true;
    }
    if(activePublicCollection&&activePublicCollection.tracks.length===custom.length){
      insertAt(activePublicCollection.tracks,index,destination);
      activePublicCollection.dirtyOrder=true;
    }
    if(activeReferenceTracks&&activeReferenceTracks.length===custom.length)
      insertAt(activeReferenceTracks,index,destination);
    if(!activePublicPlaylist&&!activePublicCollection)activeLocalOrderDirty=true;
    // TEST152: moving a song inside a linked published draft must update the
    // private draft order (not only a temporary local playback order).
    // Keep any new songs added to the draft since playback opened.
    if(activeRemixDraftId){
      var reorderedDraft=remixDrafts.find(function(d){return d.id===activeRemixDraftId;});
      if(reorderedDraft&&reorderedDraft.remoteEditId&&
         activeReferenceTracks&&activeReferenceTracks.length===custom.length){
        var trackByKey=new Map(reorderedDraft.tracks.map(function(t){
          return [remixRefKey(t),t];
        }));
        var used=new Set(),newOrder=[];
        activeReferenceTracks.forEach(function(ref){
          var key=remixRefKey(ref);
          if(trackByKey.has(key)&&!used.has(key)){
            newOrder.push(trackByKey.get(key));used.add(key);
          }
        });
        reorderedDraft.tracks.forEach(function(t){
          var key=remixRefKey(t);
          if(!used.has(key)){newOrder.push(t);used.add(key);}
        });
        reorderedDraft.tracks=newOrder;
        activeLocalOrderDirty=false;
        preserveRemixes();
        renderRemixes();
      }
    }
    player.sidListIndex=relocateCursor(player.sidListIndex,index,destination);
    selectedLiveIndex=relocateCursor(selectedLiveIndex,index,destination);
    queuedLiveIndex=relocateCursor(queuedLiveIndex,index,destination);
    renderLivePlaylist();
    var scroller=document.getElementById('ricoLivePlaylistItems');
    var movedRow=scroller&&(activePublicCollection&&activePublicCollection.id===NO_HVSC_COLLECTION_ID
      ?scroller.querySelector('.rico-live-edit-row[data-sid-index="'+destination+'"]')
      :scroller.children[destination]);
    if(movedRow){
      var moved=movedRow.getBoundingClientRect(),visible=scroller.getBoundingClientRect();
      if(moved.top<visible.top)scroller.scrollTop-=visible.top-moved.top+4;
      else if(moved.bottom>visible.bottom)scroller.scrollTop+=moved.bottom-visible.bottom+4;
    }
    $('#ricoLiveStatus').text((activeRemixDraftId&&remixDrafts.some(function(d){
      return d.id===activeRemixDraftId&&d.remoteEditId;
    }))||activePublicPlaylist
      ? 'Order changed. Press REPUBLISH to update the published playlist.'
      : activePublicCollection||isOldSidCurated()
        ? 'Order changed. Press SAVE and enter the beta key to keep it publicly.'
        : 'Order changed. Press SAVE to keep this order without publishing.');
  }
  function removeLiveSong(index){
    if(!customActive||loadedRankedPlaylist||savingCommunityEdits||activePublicCollection||index<0||index>=custom.length)return;
    var wasCurrent=player.sidListIndex===index;
    custom.splice(index,1);
    largePlaylistStructureRevision++;
    if(activePublicPlaylist&&Array.isArray(activePublicPlaylist.tracks))activePublicPlaylist.tracks.splice(index,1);
    if(embeddedHvscPaths.length===custom.length+1)embeddedHvscPaths.splice(index,1);
    if(activeReferenceTracks&&activeReferenceTracks.length===custom.length+1)activeReferenceTracks.splice(index,1);
    if(!activePublicPlaylist&&!activePublicCollection)activeLocalOrderDirty=true;
    if(!custom.length){
      player.isPlaying=false;player.isPaused=false;
      player.sidListIndex=false;
      player.initFileSelection();
      $('#ricoLiveStatus').text('Empty temporary playlist. Reload original to restore songs.');
    }else if(wasCurrent){
      loadCustomIndex(Math.min(index,custom.length-1));
    }else{
      if(typeof player.sidListIndex==='number' && index<player.sidListIndex)player.sidListIndex--;
      player.initFileSelection();
    }
    renderLivePlaylist();
    $('#ricoLiveStatus').text('Song removed temporarily. Reload to undo.'+
      (activePublicPlaylist&&activePublicPlaylist.remoteId?' Use SAVE CHANGES + beta key to update the public list.':''));
  }
  // TEST64: the public beta key is requested in a small, accessible overlay.
  // Never persist it in localStorage, DOM attributes or GitHub.
  function askBetaKeyDialog(action){
    return new Promise(function(resolve){
      var cover=document.createElement('div');
      cover.className='rico-beta-overlay';
      var dialog=document.createElement('form');
      dialog.className='rico-beta-dialog';
      dialog.setAttribute('role','dialog');
      dialog.setAttribute('aria-modal','true');
      dialog.setAttribute('aria-label','Beta key for saving playlist');
      var heading=document.createElement('strong');
      heading.textContent=action==='PIN'?'FIX PLAYLIST POSITION':
        (action==='ARCHIVE'?'ARCHIVE NO HVSC':(action==='PUBLISH'?'PUBLISH PLAYLIST':'SAVE CHANGES'));
      var message=document.createElement('p');
      message.textContent=action==='PIN'
        ?'Enter your beta key to lock or unlock this Community position. Fixed slots are kept in this browser; public playlist order is saved through D1.'
        :(action==='ARCHIVE'
        ?'Save these SID files publicly in NO HVSC for preservation and REMIX. Only archive music you have permission to share. Enter your beta key.'
        :(action==='PUBLISH'?'Enter the beta key to publish this playlist for everyone.':
          'Enter the beta key to publish changes to the original playlist for everyone (added, removed or reordered songs).'));
      var input=document.createElement('input');
      input.type='password';input.placeholder='Beta key';input.autocomplete='off';
      input.setAttribute('aria-label','Beta key');
      input.required=true;
      var actions=document.createElement('div');actions.className='rico-beta-actions';
      var cancel=document.createElement('button');cancel.type='button';cancel.textContent='CANCEL';
      var save=document.createElement('button');save.type='submit';save.textContent=action==='PIN'?'CONFIRM':(action==='ARCHIVE'?'ARCHIVE':(action==='PUBLISH'?'PUBLISH':'SAVE'));
      actions.appendChild(cancel);actions.appendChild(save);
      dialog.appendChild(heading);dialog.appendChild(message);dialog.appendChild(input);dialog.appendChild(actions);
      cover.appendChild(dialog);document.body.appendChild(cover);
      var finished=false;
      function finish(value){
        if(finished)return;finished=true;
        document.removeEventListener('keydown',onKey,true);
        cover.remove();resolve(value);
      }
      function onKey(event){
        if(event.key==='Escape'){event.preventDefault();event.stopPropagation();finish(null);}
        else if(event.target===input)event.stopPropagation();
      }
      // Protect the input from the original SID player keyboard and mouse listeners.
      ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
        dialog.addEventListener(type,function(event){event.stopPropagation();});
      });
      dialog.addEventListener('submit',function(event){event.preventDefault();event.stopPropagation();finish(input.value||null);});
      cancel.addEventListener('click',function(){finish(null);});
      cover.addEventListener('click',function(event){if(event.target===cover)finish(null);});
      document.addEventListener('keydown',onKey,true);
      input.focus();
    });
  }

  // TEST165: NO HVSC is a permanent public SID archive. Import alone keeps
  // files local. The beta-key dialog explicitly authorizes archival.
  function toNoHvscBase64(bytes){
    var binary='';
    for(var at=0;at<bytes.length;at+=8192)
      binary+=String.fromCharCode.apply(null,bytes.subarray(at,at+8192));
    return btoa(binary);
  }
  async function binarySidHash(bytes){
    var digest=await crypto.subtle.digest('SHA-256',bytes);
    return Array.prototype.map.call(new Uint8Array(digest),function(v){
      return v.toString(16).padStart(2,'0');
    }).join('');
  }
  function noHvscFileName(item){
    var name=String(item.file||item.name||'sid').split(/[\/\\]/).pop()
      .replace(/[<>:*?|]/g,'_').slice(0,188);
    name=/\.sid$/i.test(name)?name:name.replace(/\.[^.]*$/,'')+'.sid';
    // TEST221: label only a verified alternate FIX, never change its bytes.
    return item._noHvscFix&&!/_FIX\.sid$/i.test(name)
      ?name.replace(/\.sid$/i,'_FIX.sid'):name;
  }
  async function archiveImportedSidFiles(items,required,onProgress){
    var entries=items.filter(function(item){
      return item&&item.localBytes instanceof Uint8Array&&
        !item._noHvscAssetId;
    });
    if(!entries.length)return 0;
    var capResponse=await fetch(communityWriteApi+'/capabilities',{cache:'no-store'});
    if(!capResponse.ok)throw Error('NO HVSC archive service unavailable.');
    var cap=await capResponse.json();
    if(!cap.noHvscArchive||!cap.sidUploadsEnabled){
      if(required)throw Error('NO HVSC archive needs the updated Cloudflare Worker and SID storage. Files remain local.');
      $('#ricoPlaylistStatus').text('Imported locally. NO HVSC archiving needs Cloudflare Worker TEST165.');
      return 0;
    }
    // A previously archived identical binary can be reused without uploading.
    var archived=await fetch(communityWriteApi+'/no-hvsc',{cache:'no-store'});
    if(!archived.ok)throw Error('Cannot verify the NO HVSC archive.');
    var catalog=await archived.json();
    if(!Array.isArray(catalog.tracks))throw Error('Invalid NO HVSC catalog.');
    var known=new Map(catalog.tracks.map(function(t){return [t.sidId,t];}));
    var pendingById=new Map();
    for(var entry of entries){
      // Exact duplicate checks include previously imported copies in this batch.
      var id=entry._ricoSha256||await binarySidHash(entry.localBytes);
      var stored=known.get(id);
      if(stored){
        entry._noHvscAssetId=id;
        entry._noHvscFile=stored.file;
      }else{
        var task=pendingById.get(id);
        if(!task){
          task={id:id,file:noHvscFileName(entry),entries:[]};
          pendingById.set(id,task);
        }
        task.entries.push(entry);
      }
    }
    var pending=Array.from(pendingById.values());
    if(!pending.length)return 0;
    if(typeof onProgress==='function')onProgress('ARCHIVING',0,pending.length);
    var key=await askBetaKeyDialog('ARCHIVE');
    if(!key){
      if(required)throw Error('NO HVSC archive cancelled; SID remains local.');
      return 0;
    }
    var maxBatch=Math.max(1,Number(cap.sidUploadLimit)||15),saved=0;
    // Reuse the existing GitHub/R2 upload batch size.
    for(var start=0;start<pending.length;start+=maxBatch){
      var batch=pending.slice(start,start+maxBatch);
      if(typeof onProgress==='function')onProgress('ARCHIVING',start,pending.length);
      var result=await fetch(communityWriteApi+'/no-hvsc',{
        method:'POST',headers:{'Content-Type':'application/json','X-Beta-Key':key},
        body:JSON.stringify({format:'ricos-no-hvsc-upload',version:1,
          tracks:batch.map(function(row){return {file:row.file,
            sidBase64:toNoHvscBase64(row.entries[0].localBytes)};})})
      });
      var receipt=await result.json().catch(function(){return {};});
      if(!result.ok)throw Error(receipt.error||'NO HVSC archive failed (HTTP '+result.status+')');
      if(receipt.format!=='ricos-no-hvsc-receipt'||!Array.isArray(receipt.tracks)||
         receipt.tracks.length!==batch.length)
        throw Error('NO HVSC server did not confirm the SID archives.');
      // A confirmed D1 GET is required before a track can be used in Remix.
      var check=await fetch(communityWriteApi+'/no-hvsc?check='+Date.now(),{cache:'no-store'});
      if(!check.ok)throw Error('NO HVSC archive verification failed.');
      var reloaded=await check.json();
      var verified=new Map((reloaded.tracks||[]).map(function(t){return [t.sidId,t];}));
      for(var i=0;i<batch.length;i++){
        var row=batch[i],remote=receipt.tracks[i],confirmed=verified.get(row.id);
        if(remote.sidId!==row.id||!confirmed)
          throw Error('NO HVSC could not verify '+row.file+'. Keep the original file.');
        var checkAsset=await fetch(communityWriteApi+'/sid-assets/'+row.id,{cache:'no-store'});
        if(!checkAsset.ok)
          throw Error('NO HVSC binary cannot be downloaded: '+row.file+'. Keep the original file.');
        var storedBytes=new Uint8Array(await checkAsset.arrayBuffer());
        if((await binarySidHash(storedBytes))!==row.id)
          throw Error('NO HVSC binary integrity verification failed: '+row.file+'.');
        row.entries.forEach(function(entry){
          entry._noHvscAssetId=row.id;
          entry._noHvscFile=confirmed.file||row.file;
        });
        saved++;
        if(typeof onProgress==='function')
          onProgress('ARCHIVING',start+i+1,pending.length);
      }
    }
    $('#ricoPlaylistStatus').text(saved+' new SID archived in NO HVSC and available for REMIX.');
    return saved;
  }
  function startNoHvscArchive(entries,required,onProgress){
    var running=archiveImportedSidFiles(entries,required,onProgress);
    entries.forEach(function(entry){entry._noHvscPending=running;});
    var clean=function(){entries.forEach(function(entry){
      if(entry._noHvscPending===running)entry._noHvscPending=null;
    });};
    running.then(clean,clean);
    return running;
  }
  // TEST107: a 2xx response is not proof that the ordering was persisted.
  // Re-read the canonical Cloudflare record and compare every immutable SID ref.
  async function verifyRemoteOrder(url,expected,kind){
    var response=await communityReadWithTimeout(url+'?verify='+Date.now(),20000);
    if(!response.ok)throw Error('Cannot verify saved order on server (HTTP '+response.status+').');
    var data=await response.json();
    if(!data||!Array.isArray(data.tracks)||data.tracks.length!==expected.length)
      throw Error('Server returned a different number of tracks after SAVE.');
    var same=data.tracks.every(function(row,index){
      var want=expected[index];
      return kind==='collection'
        ? row.sidId===want.sidId&&row.file===want.file
        : remixRefKey(row)===remixRefKey(want);
    });
    if(!same)throw Error('Server order differs from the playlist. SAVE was not confirmed; do not reload yet.');
    return data;
  }
  // TEST110: one-time adoption of OLD SID COLLECTION RICO from GitHub to D1.
  // Keep all 298 verified HVSC references, with no uploaded SID binaries.
  // On an uncertain previous POST, look up the existing D1 list instead of
  // publishing duplicates. The current playing list is never rebuilt here.
  async function adoptOldSidCollection(){
    if(savingCommunityEdits||!isOldSidCurated()||loadedRankedPlaylist||!customActive)return;
    if(!activeReferenceTracks||activeReferenceTracks.length!==custom.length||!custom.length)
      throw Error('SID references lost synchronization; reload the playlist before saving.');
    var desired=activeReferenceTracks.map(remixCanonicalRef);
    var identity=remixRefKey;
    if(new Set(desired.map(identity)).size!==desired.length)
      throw Error('Duplicate reference detected; no changes published.');
    var key=await askBetaKeyDialog('SAVE');
    if(!key)return;
    await ensureBetaServerReady();
    savingCommunityEdits=true;renderLivePlaylist();
    try{
      var listResponse=await fetch(communityWriteApi+'/playlists',{cache:'no-store'});
      if(!listResponse.ok)throw Error('Public playlist catalog unavailable; no upload was attempted.');
      var listing=await listResponse.json();
      if(!listing||!Array.isArray(listing.playlists))
        throw Error('Invalid public playlist catalog. No upload attempted.');
      var matches=listing.playlists.filter(function(t){
        return t&&t.title==='OLD SID COLLECTION RICO'&&t.createdBy==='RICO'&&
          typeof t.id==='string'&&/^[a-z0-9-]{12,48}$/i.test(t.id);
      });
      if(matches.length>1)throw Error('Multiple editable OLD SID COLLECTION RICO lists found. Resolve duplicates before saving.');
      var id=matches.length?matches[0].id:'';
      var url=id?communityWriteApi+'/playlists/'+encodeURIComponent(id):communityWriteApi+'/playlists';
      var payload={format:'ricos-sid-playlist',version:2,
        name:'OLD SID COLLECTION RICO',createdBy:'RICO',tracks:desired};
      if(id){
        var priorResponse=await fetch(url+'?compare='+Date.now(),{cache:'no-store'});
        if(!priorResponse.ok)throw Error('Existing editable playlist could not be read.');
        var prior=await priorResponse.json();
        var available=new Set((prior.tracks||[]).map(identity));
        if(prior.tracks.length!==desired.length||desired.some(function(t){return !available.has(identity(t));}))
          throw Error('An editable version exists but its song selection changed. Load that public version instead of overwriting its changes.');
      }
      var response=await fetch(url,{
        method:id?'PUT':'POST',
        headers:{'Content-Type':'application/json','X-Beta-Key':key},
        body:JSON.stringify(payload)
      });
      var raw=await response.text(),result;
      try{result=JSON.parse(raw);}catch(parseErr){result={error:raw.slice(0,200)};}
      if(!response.ok&&!(id&&response.status===400&&result.error==='No playlist changes to save'))
        throw Error(result.error||'Cloudflare SAVE failed (HTTP '+response.status+').');
      if(!id){
        if(!result.id)throw Error('Cloudflare did not return the new playlist ID. Do not repeat POST until checking the public catalog.');
        id=result.id;
      }
      var readUrl=communityWriteApi+'/playlists/'+encodeURIComponent(id);
      await verifyRemoteOrder(readUrl,desired,'playlist');
      // TEST246: the first verified adoption is a NEW published list.
      // An existing authorized update retains TEST219's REPUBLISH behavior.
      if(!matches.length&&typeof window.ricoPromoteNewCommunityPlaylist==='function')
        await window.ricoPromoteNewCommunityPlaylist(id,key);
      else if(matches.length&&response.ok&&result.updated===true&&
         typeof window.ricoPromoteEditedCommunityPlaylist==='function')
        await window.ricoPromoteEditedCommunityPlaylist(id,key);
      activePublicPlaylist={remoteId:id,name:payload.name,createdBy:payload.createdBy,
        tracks:desired.slice(),originalCount:desired.length,dirtyOrder:false};
      activeCuratedCatalogId=null;
      activeLocalOrderDirty=false;
      renderLivePlaylist();
      $('#ricoLiveStatus').text('SAVE verified: OLD SID COLLECTION RICO is now public and editable ('+desired.length+' HVSC SID).');
      if(typeof window.ricoRefreshCommunityCatalog==='function'){
        try{await window.ricoRefreshCommunityCatalog();}
        catch(refreshError){console.warn('Cloudflare SAVE succeeded; catalog refresh pending',refreshError);}
      }
    }catch(error){
      console.warn('TEST110: OLD SID collection adoption unverified',error);
      $('#ricoLiveStatus').text('SAVE NOT VERIFIED: '+error.message+' Original order remains available. Retry only after checking the public catalog.');
    }finally{savingCommunityEdits=false;renderLivePlaylist();}
  }
  async function savePublicRemovals(){
    var collection=activePublicCollection,playlist=activePublicPlaylist;
    if((collection&&collection.test432ReadOnly)||
       (playlist&&playlist.test432ReadOnly)){
      $('#ricoLiveStatus').text('TEST432: filtered SID archive is read-only.');
      return;
    }
    if(savingCommunityEdits||(!collection&&!playlist))return;
    var changed=collection ? collection.dirtyOrder :
      (playlist.dirtyOrder||playlist.tracks.length!==playlist.originalCount);
    if(!changed){$('#ricoLiveStatus').text('No pending changes to save.');return;}
    if(playlist&&!playlist.tracks.length){
      $('#ricoLiveStatus').text('Keep at least one song in a public playlist.');return;
    }
    var key=await askBetaKeyDialog('SAVE');
    if(!key)return;
    try{await ensureBetaServerReady();}
    catch(error){$('#ricoLiveStatus').text(error.message);return;}
    savingCommunityEdits=true;renderLivePlaylist();
    try{
      var capabilitiesResponse=await fetch(communityWriteApi+'/capabilities',{cache:'no-store'});
      if(!capabilitiesResponse.ok)throw Error('Cannot check publication capabilities.');
      var cap=await capabilitiesResponse.json();
      if(collection&&!cap.sidCollectionReorder)
        throw Error('Cloudflare Worker TEST94 is not deployed yet. Public order was not changed; your local preview is preserved.');
      if(playlist&&playlist.dirtyOrder&&!cap.playlistReorder)
        throw Error('Cloudflare Worker TEST94 is not deployed yet. Public order was not changed; your local preview is preserved.');
      var url,method='PUT',payload;
      if(collection){
        url=communityWriteApi+'/collections/'+encodeURIComponent(collection.id)+'/order';
        payload={format:'ricos-sid-order',version:1,
          expected:collection.originalTracks.map(function(t){return {sidId:t.sidId,file:t.file};}),
          order:collection.tracks.map(function(t){return t.originalIndex;})};
      }else{
        url=communityWriteApi+'/playlists/'+encodeURIComponent(playlist.remoteId);
        payload={format:'ricos-sid-playlist',version:2,
          name:playlist.name,createdBy:playlist.createdBy,
          tracks:playlist.tracks.map(remixCanonicalRef)};
      }
      var response=await fetch(url,{
        method:method,headers:{'Content-Type':'application/json','X-Beta-Key':key},
        body:JSON.stringify(payload)
      });
      var receipt=await response.json();
      // If a previous request succeeded but its verification failed, some
      // backends report "no changes" on retry. Re-reading is authoritative.
      if(!response.ok&&!(!collection&&response.status===400&&
         receipt.error==='No playlist changes to save'))
        throw Error(receipt.error||'Could not save public order.');
      var readUrl=collection
        ? communityWriteApi+'/collections/'+encodeURIComponent(collection.id)
        : communityWriteApi+'/playlists/'+encodeURIComponent(playlist.remoteId);
      var expectedRows=collection
        ? collection.tracks.map(function(t){return {sidId:t.sidId,file:t.file};})
        : playlist.tracks.map(remixCanonicalRef);
      await verifyRemoteOrder(readUrl,expectedRows,collection?'collection':'playlist');
      // TEST219: Community playlists only. OUR COLLECTION SID track ordering
      // is independent and does not affect Community playlist positions.
      if(playlist&&response.ok&&receipt.updated===true&&
         typeof window.ricoPromoteEditedCommunityPlaylist==='function'){
        await window.ricoPromoteEditedCommunityPlaylist(playlist.remoteId,key);
        if(typeof window.ricoRefreshCommunityCatalog==='function')
          try{await window.ricoRefreshCommunityCatalog();}
          catch(refreshError){console.warn('Updated playlist saved; Community refresh pending',refreshError);}
      }
      if(collection){
        collection.originalTracks=collection.tracks.map(function(t){return {sidId:t.sidId,file:t.file};});
        collection.tracks.forEach(function(t,i){t.originalIndex=i;});
        collection.dirtyOrder=false;
      }else{
        playlist.originalCount=playlist.tracks.length;
        playlist.dirtyOrder=false;
      }
      $('#ricoLiveStatus').text('SAVE verified: '+expectedRows.length+' SID in the correct order on the server.');
    }catch(error){
      // Never erase an unsaved order or claim persistence when verification fails.
      console.warn('TEST107: public order not confirmed',error);
      $('#ricoLiveStatus').text('SAVE NOT VERIFIED: '+error.message+' The current order is still here; retry SAVE before reloading.');
    }finally{savingCommunityEdits=false;renderLivePlaylist();}
  }
  // TEST66: multiple, independent in-progress remix destinations.
  // Drafts contain only HVSC references and editorial labels, never SID bytes or beta keys.
  var remixDrafts=[],remixTarget='',remixOpen=false,remixBusy=false;
  var remixCounter=0;
  // TEST118: Published lists can be selected as destinations while another
  // playlist is playing. Only D1 reference lists can be updated in place.
  var publishedRemixChoices=[];
  // TEST220: ADD + TO destination is a deliberate, per-open selection.
  // Never restore a previous choice after reopening or selecting a playlist.
  // Keep REMIX drafts and the editing target independent and persistent.
  var preferredRemixDestination='';
  try{localStorage.removeItem('rico-add-to-destination');}catch(e){}
  function rememberRemixDestination(value){
    preferredRemixDestination=value;
  }
  function resetAddToDestination(){
    rememberRemixDestination('');
    var selector=document.getElementById('ricoRemixTarget');
    if(selector)selector.value='';
  }
  // TEST165: immutable SID assets from NO HVSC and original HVSC ZIP references.
  function remixRefKey(ref){return (ref.sidId?'sid:'+ref.sidId:'pack:'+ref.pack)+'::'+ref.file;}
  function remixRefPair(ref){return [ref.sidId||ref.pack,ref.file];}
  function remixCanonicalRef(ref){
    return ref.sidId?{sidId:ref.sidId,file:ref.file}:{pack:ref.pack,file:ref.file};
  }
  function validRemixRef(ref){
    if(!ref||typeof ref.file!=='string'||ref.file.includes('..')||
       ref.file.includes('\\')||!/^[^<>:*?|]+\.sid$/i.test(ref.file))return false;
    if(ref.sidId)return /^[a-f0-9]{64}$/.test(ref.sidId)&&!ref.file.includes('/')&&!ref.pack;
    return typeof ref.pack==='string'&&
      /^library\/packs\/(?:musicians|demos)\/[A-Za-z0-9_./-]+\.zip$/.test(ref.pack)&&
      !ref.pack.includes('..');
  }
  function remixTrackKeys(tracks){
    return JSON.stringify(tracks.map(remixRefPair));
  }
  async function remixSnapshotHash(tracks){
    var bytes=new TextEncoder().encode(remixTrackKeys(tracks));
    var digest=await crypto.subtle.digest('SHA-256',bytes);
    return Array.from(new Uint8Array(digest),function(v){return v.toString(16).padStart(2,'0');}).join('');
  }
  // TEST162 — prepare the missing Los Pat Moritas SID for the existing
  // 20-track D1 playlist. Prefer HVSC references; originals are only used
  // when absent from the indexed HVSC collection. This is a PRIVATE DRAFT:
  // it NEVER changes the published playlist without REPUBLISH + beta key.
  async function stagePatMoritasAdditions(draft){
    if(!draft||draft.remoteEditId!=='8cf5e857-19d3-48cf-a154-53f046ee65e2')
      return 0;
    var response=await fetch('community/migrations/los-pat-moritas-2026.json',{cache:'no-store'});
    if(!response.ok)throw Error('Los Pat Moritas additions are not available ('+response.status+').');
    var manifest=await response.json();
    if(!manifest||manifest.format!=='spotysid-lpm-migration'||manifest.version!==1||
      manifest.publishedPlaylistId!==draft.remoteEditId||!Array.isArray(manifest.additions)||
      manifest.additions.length!==14)throw Error('Invalid Los Pat Moritas migration data.');
    var current=new Set(draft.tracks.map(function(t){return remixRefKey(t);}));
    var added=0;
    manifest.additions.forEach(function(ref){
      if(!ref||typeof ref.pack!=='string'||typeof ref.file!=='string'||!ref.title||
        !/^library\/packs\/musicians\/L\/[A-Za-z0-9_.-]+\.zip$/.test(ref.pack)||
        !/^[A-Za-z0-9_.-]+\.sid$/.test(ref.file))
        throw Error('Invalid additional Los Pat Moritas SID reference.');
      var key=remixRefKey(ref);
      if(current.has(key))return;
      current.add(key);
      draft.tracks.push({pack:ref.pack,file:ref.file,title:ref.title,artist:'Los Pat Moritas'});
      added++;
    });
    return added;
  }
  // TEST186: stage new Codeblasters HVSC references in the EXISTING public
  // playlist's private EDIT draft. Never change D1 without REPUBLISH + beta key.
  async function stageCodeblastersAdditions(draft){
    if(!draft||!draft.remoteEditId||!/(?:^|\b)code[\s_-]*blasters(?:\b|$)/i.test(String(draft.name||'')))
      return 0;
    var response=await fetch('community/migrations/the-codeblasters-2026.json',{cache:'no-store'});
    if(!response.ok)throw Error('The Codeblasters additions unavailable ('+response.status+').');
    var manifest=await response.json();
    if(!manifest||manifest.format!=='spotysid-group-migration'||manifest.version!==1||
      manifest.group!=='The Codeblasters'||!Array.isArray(manifest.additions)||
      manifest.additions.length!==6)throw Error('Invalid The Codeblasters migration data.');
    var known=new Set(draft.tracks.map(remixRefKey)),added=0;
    manifest.additions.forEach(function(ref){
      if(!validRemixRef(ref)||typeof ref.title!=='string'||!ref.title.trim())
        throw Error('Invalid Codeblasters SID reference.');
      var key=remixRefKey(ref);
      if(known.has(key))return;
      known.add(key);
      draft.tracks.push({pack:ref.pack,file:ref.file,title:ref.title,artist:ref.artist||''});
      added++;
    });
    return added;
  }
  async function beginPublishedEdit(id,openEditor){
    // TEST263: choosing ADD + TO is not an instruction to open the editor.
    // Explicit EDIT actions retain their usual editor behavior.
    var showEditor=openEditor!==false;
    if(!/^[a-z0-9-]{12,48}$/i.test(id))throw Error('Invalid published playlist ID.');
    var existing=remixDrafts.find(function(d){return d.remoteEditId===id;});
    if(existing){
      var addedExisting=await stagePatMoritasAdditions(existing);
      var addedCodeblasters=await stageCodeblastersAdditions(existing);
      remixTarget=existing.id;remixOpen=showEditor;rememberRemixDestination('published:'+id);
      preserveRemixes();renderRemixes();
      remixNotice(addedExisting?
        'LOS PAT MORITAS: '+addedExisting+' missing SID added to your private draft. Use REPUBLISH to save the same public list.':
        addedCodeblasters?'THE CODEBLASTERS: '+addedCodeblasters+' missing SID prepared in this draft. Use REPUBLISH to save this same public list.':
        'Continuing unpublished changes for '+existing.name+'. ADD + TO is ready.');
      return;
    }
    if(remixDrafts.length>=25)throw Error('Maximum 25 editable drafts. Finish an existing one first.');
    var response=await fetch(communityWriteApi+'/playlists/'+encodeURIComponent(id),{cache:'no-store'});
    if(!response.ok)throw Error('Published playlist unavailable ('+response.status+').');
    var source=await response.json();
    if(!source||source.format!=='ricos-sid-playlist'||source.version!==2||
       !Array.isArray(source.tracks)||!source.tracks.length||source.tracks.length>2000||
       !source.tracks.every(validRemixRef))
      throw Error('This published playlist has invalid SID references.');
    // Do not start playback; copy reference paths into a private draft only.
    var tracks=source.tracks.map(function(t){return Object.assign(remixCanonicalRef(t),{title:t.title||t.file,artist:t.artist||''});});
    remixCounter++;
    var draft={id:'remix-'+Date.now()+'-'+remixCounter,name:source.name,
      creator:source.createdBy,remoteEditId:id,
      baseTracks:tracks.map(remixCanonicalRef),
      tracks:tracks};
    var addedSids=await stagePatMoritasAdditions(draft);
    var addedCodeblasters=await stageCodeblastersAdditions(draft);
    remixDrafts.push(draft);remixTarget=draft.id;remixOpen=showEditor;
    rememberRemixDestination('published:'+id);
    preserveRemixes();renderRemixes();
    remixNotice(addedSids?
      'LOS PAT MORITAS: '+addedSids+' missing SID prepared ('+draft.tracks.length+' total). Press REPUBLISH and enter the beta key to update the existing public list.':
      addedCodeblasters?'THE CODEBLASTERS: '+addedCodeblasters+' missing SID prepared ('+draft.tracks.length+' total). Use REPUBLISH + beta key to update this same public playlist.':
      'Editing '+draft.name+' privately. Play any other list and press + to add its songs. PUBLISH CHANGES keeps the same public ID.');
  }
  async function selectRemixDestination(value){
    // Destination selection is independent of the floating playlist editor.
    remixOpen=false;
    rememberRemixDestination(value);
    if(value.indexOf('published:')!==0){
      remixTarget=value;
      preserveRemixes();renderRemixes();
      return;
    }
    var id=value.slice('published:'.length);
    renderRemixes();
    try{await beginPublishedEdit(id,false);}
    catch(error){remixNotice('Could not select published playlist: '+error.message);renderRemixes();}
  }
  function selectedRemix(){return remixDrafts.find(function(d){return d.id===remixTarget;})||null;}
  function preserveRemixes(){
    try{
      var snapshot=JSON.stringify({drafts:remixDrafts,target:remixTarget,counter:remixCounter});
      localStorage.setItem('rico-remix-test68-persistent',snapshot);
      sessionStorage.setItem('rico-remix-test66',snapshot);
    }catch(error){
      try{sessionStorage.setItem('rico-remix-test66',JSON.stringify({drafts:remixDrafts,target:remixTarget,counter:remixCounter}));}
      catch(inner){console.warn('Remix draft storage unavailable',inner);}
    }
  }
  function restoreRemixes(){
    try{
      // Prefer the persistent copy; import TEST66 session drafts on first upgrade.
      var persistent=localStorage.getItem('rico-remix-test68-persistent');
      var legacy=sessionStorage.getItem('rico-remix-test66');
      var data=JSON.parse(persistent||legacy||'null');
      if(!persistent&&legacy)localStorage.setItem('rico-remix-test68-persistent',legacy);
      if(data&&Array.isArray(data.drafts)){
        remixDrafts=data.drafts.filter(function(d){
          return d&&typeof d.id==='string'&&typeof d.name==='string'&&
            typeof d.creator==='string'&&Array.isArray(d.tracks)
            &&d.tracks.length<=2000&&d.tracks.every(validRemixRef)&&
            (!d.remoteEditId||(
              /^[a-z0-9-]{12,48}$/i.test(d.remoteEditId)&&Array.isArray(d.baseTracks)&&
              d.baseTracks.length<=2000&&d.baseTracks.every(validRemixRef)
            ));
        });
        remixCounter=Number(data.counter)||remixDrafts.length;
        remixTarget=remixDrafts.some(function(d){return d.id===data.target;})?data.target:'';
      }
    }catch(error){console.warn('Remix drafts were not restored',error);}
  }
  // TEST156: creation is a separate, empty form. Never preload another
  // playlist, create a placeholder title, or change ADD + TO until the user
  // explicitly chooses a destination from the floating playlist.
  var creatingNewRemix=false;
  // TEST246: new, unpublished drafts appear first for their creator only.
  var communityNewestDraftId='';
  function createRemix(){
    creatingNewRemix=true;
    remixOpen=true;
    renderRemixes();
    $('#ricoRemixName,#ricoRemixCreator').prop('disabled',false).val('');
    $('#ricoRemixFloatHeader strong').text('CREATE PLAYLIST');
    $('#ricoRemixClose').text('CREATE');
    var field=document.getElementById('ricoRemixName');
    if(field){field.focus();field.setSelectionRange(0,0);}
  }
  // TEST158: cancellation discards form text only; no draft is created
  // and the selected ADD + TO destination is untouched.
  function cancelNewRemix(){
    if(!creatingNewRemix)return;
    creatingNewRemix=false;
    remixOpen=false;
    $('#ricoRemixName,#ricoRemixCreator').val('');
    renderRemixes();
  }
  function finishNewRemix(){
    if(!creatingNewRemix)return;
    var name=$('#ricoRemixName').val().trim();
    var creator=$('#ricoRemixCreator').val().trim();
    if(!name){$('#ricoRemixName').trigger('focus');return;}
    if(!creator){$('#ricoRemixCreator').trigger('focus');return;}
    remixCounter++;
    var draft={id:'remix-'+Date.now()+'-'+remixCounter,
      name:name.slice(0,100),creator:creator.slice(0,60),tracks:[]};
    remixDrafts.push(draft);
    communityNewestDraftId=draft.id;
    // The previous ADD + TO destination stays intact.
    // The new playlist appears in that destination selector for explicit use.
    remixTarget=draft.id;
    preserveRemixes();
    creatingNewRemix=false;
    remixOpen=false;
    renderRemixes();
  }
  // TEST421: the normal notices are hidden while COMMUNITY is open.
  // Keep PUBLISH progress/errors visible outside all playlist windows.
  var ricoPublishNoticeNode=null;
  function visiblePublishNotice(message,finished){
    if(!ricoPublishNoticeNode){
      ricoPublishNoticeNode=document.createElement('div');
      ricoPublishNoticeNode.id='ricoPublishGlobalNotice';
      ricoPublishNoticeNode.setAttribute('role','status');
      ricoPublishNoticeNode.setAttribute('aria-live','polite');
      ricoPublishNoticeNode.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483646;max-width:min(90vw,750px);background:#1a174d;color:#fff;border:2px solid #a3a7ff;padding:12px 18px;font:14px monospace;box-shadow:0 4px 24px #0009;white-space:pre-wrap;pointer-events:none';
      document.body.appendChild(ricoPublishNoticeNode);
    }
    ricoPublishNoticeNode.textContent=message;
    ricoPublishNoticeNode.style.display='block';
    if(finished){
      ricoPublishNoticeNode.style.pointerEvents='auto';
      if(!ricoPublishNoticeNode.querySelector('button')){
        var close=document.createElement('button');
        close.type='button';close.textContent=' × ';
        close.setAttribute('aria-label','Close PUBLISH notice');
        close.style.cssText='margin-left:12px;font:inherit;color:inherit;background:transparent;border:1px solid currentColor;cursor:pointer';
        close.addEventListener('click',function(){ricoPublishNoticeNode.style.display='none';});
        ricoPublishNoticeNode.appendChild(close);
      }
    }else ricoPublishNoticeNode.style.pointerEvents='none';
  }
  function remixNotice(message){
    $('#ricoRemixStatus').text(message);
    $('#ricoLiveStatus').text(message);
    if(/^PUBLISHING|^SAVED IN D1|^FOUND ALREADY PUBLISHED|^PUBLISHED AND VERIFIED|^Remix not published|^Playlist created, but order NOT VERIFIED/.test(message))
      visiblePublishNotice(message,/^PUBLISHED AND VERIFIED|^Remix not published|^Playlist created, but order NOT VERIFIED/.test(message));
  }
  function renderRemixes(){
    var target=document.getElementById('ricoRemixTarget');
    if(!target)return;
    var selected=selectedRemix();
    target.textContent='';
    var blank=document.createElement('option');blank.value='';blank.textContent='SELECT DESTINATION';
    target.appendChild(blank);
    remixDrafts.forEach(function(d){
      var option=document.createElement('option');
      option.value=d.id;
      option.textContent=d.name;
      target.appendChild(option);
    });
    if(publishedRemixChoices.length){
      var publishedGroup=document.createElement('optgroup');
      publishedGroup.label='PUBLISHED PLAYLISTS';
      publishedRemixChoices.forEach(function(item){
        var choice=document.createElement('option');
        choice.value='published:'+item.id;
        choice.textContent=item.title;
        publishedGroup.appendChild(choice);
      });
      target.appendChild(publishedGroup);
    }
    // Select the saved destination, even when the playing playlist changes.
    var preferredDraft=remixDrafts.find(function(d){
      return d.id===preferredRemixDestination||
        (d.remoteEditId&&preferredRemixDestination==='published:'+d.remoteEditId);
    });
    var optionValue=preferredDraft?preferredDraft.id:preferredRemixDestination;
    target.value=Array.prototype.some.call(target.options,function(o){return o.value===optionValue;})
      ?optionValue:'';
    if(typeof window.ricoRenderRemixCommunityRows==='function')window.ricoRenderRemixCommunityRows();
    $('#ricoRemixCount').text(selected?selected.tracks.length+' SID':'0 SID');
    $('#ricoRemixEditor').css('display',remixOpen?'flex':'none');
    $('#ricoRemixToggle').attr('aria-expanded',remixOpen?'true':'false');
    if(!creatingNewRemix){
      $('#ricoRemixName').val(selected?selected.name:'').prop('disabled',!!(selected&&selected.remoteEditId));
      $('#ricoRemixCreator').val(selected?selected.creator:'').prop('disabled',!!(selected&&selected.remoteEditId));
    }
    $('#ricoRemixFloatHeader strong').text(creatingNewRemix?'CREATE PLAYLIST':
      selected&&selected.remoteEditId?'EDIT PUBLISHED PLAYLIST':'REMIX PLAYLIST CREATOR');
    $('#ricoRemixClose').text(creatingNewRemix?'CREATE':'DONE');
    $('#ricoRemixPublish').text(selected&&selected.remoteEditId?'REPUBLISH':'PUBLISH REMIX')
      .prop('disabled',!selected||!selected.tracks.length||remixBusy);
    $('#ricoRemixPlay').text(selected&&selected.remoteEditId?'PREVIEW CHANGES':'PLAY REMIX')
      .prop('disabled',!selected||!selected.tracks.length||remixBusy);
    $('#ricoRemixDiscard').css('display',selected&&selected.remoteEditId?'inline-block':'none')
      .prop('disabled',remixBusy);
    var items=$('#ricoRemixEntries').empty();
    $('#ricoRemixHelp').text(selected
      ? (selected.remoteEditId
        ? 'PUBLISHED LIST EDIT: Public version stays live. Press DONE, play any other playlist and use + to add songs here. PUBLISH CHANGES updates the same ID with beta key.'
        : (selected.tracks.length
          ? 'REMIX creado: '+selected.tracks.length+' SID. Pulsá DONE para continuar agregando con +, o PLAY REMIX para escucharlo.'
          : 'REMIX creado y seleccionado. Pulsá DONE y después + en las canciones que quieras agregar.'))
      : 'Choose a REMIX or PUBLISHED PLAYLIST under ADD + TO, or press NEW REMIX.');
    if(!selected){items.empty();return;}
    if(!selected.tracks.length){items.empty();return;}
    selected.tracks.forEach(function(t,index){
      var line=$('<div>').addClass('rico-remix-entry');
      $('<span>').text((index+1)+'. '+(t.title||t.file)+' — '+(t.artist||'Unknown artist')).appendTo(line);
      function moveDraft(step){
        if(remixBusy)return;
        var destination=Math.max(0,Math.min(selected.tracks.length-1,index+step));
        if(destination===index)return;
        insertAt(selected.tracks,index,destination);
        preserveRemixes();renderRemixes();
        remixNotice('Order saved locally for '+selected.name+'.');
      }
      bindReorderArrows($('<button type="button">').addClass('rico-remix-move').text('↑')
        .prop('disabled',index===0||remixBusy),-1,moveDraft).appendTo(line);
      bindReorderArrows($('<button type="button">').addClass('rico-remix-move').text('↓')
        .prop('disabled',index===selected.tracks.length-1||remixBusy),1,moveDraft).appendTo(line);
      $('<button type="button">').text('×').attr('aria-label','Remove from remix')
        .on('click',function(event){
          event.stopPropagation();selected.tracks.splice(index,1);
          preserveRemixes();renderRemixes();remixNotice('Removed from '+selected.name+'.');
        }).appendTo(line);
      items.append(line);
    });
  }
  async function addRemixTrack(index,batchMode,batchFrontIndex){
    // Add original HVSC references, not copies of embedded ranking SID bytes.
    // Never interrupt the currently playing track or silently change the source.
    remixOpen=false;
    $('#ricoRemixEditor').css('display','none');
    $('#ricoRemixToggle').attr('aria-expanded','false');
    var target=remixDrafts.find(function(d){
      return d.id===preferredRemixDestination||
        (d.remoteEditId&&preferredRemixDestination==='published:'+d.remoteEditId);
    })||null;
    if(!target&&preferredRemixDestination.indexOf('published:')===0){
      try{
        await beginPublishedEdit(preferredRemixDestination.slice('published:'.length),false);
        target=selectedRemix();
      }catch(error){remixNotice('Cannot select destination: '+error.message);return;}
    }
    if(!target){remixNotice('Select a destination first using ADD + TO.');return;}
    var sidEntry=(player.sidList||[])[index];
    if(!sidEntry){remixNotice('SID selection no longer available.');return;}
    // TEST111: reference-only v2 playlists already validated and loaded every
    // SID from its real HVSC ZIP. Keep the source from activeReferenceTracks,
    // whether the list is a GitHub curated file, local REMIX, or Cloudflare D1.
    // The candidate indices are maintained by moveLiveSong/removeLiveSong.
    var candidate=null;
    if(customActive&&activeReferenceTracks&&
       activeReferenceTracks.length===(player.sidList||[]).length){
      candidate=activeReferenceTracks[index];
    }else if(customActive&&activePublicPlaylist&&
             activePublicPlaylist.tracks.length===(player.sidList||[]).length){
      candidate=activePublicPlaylist.tracks[index];
    }else if(customActive&&activePublicCollection&&
             activePublicCollection.tracks.length===(player.sidList||[]).length){
      candidate=activePublicCollection.tracks[index];
    }
    try{
      var reference=null;
      if(candidate&&candidate.sidId&&candidate.file){
        reference={sidId:candidate.sidId,file:candidate.file,
          title:sidEntry.name||candidate.file,artist:sidEntry.author||''};
      }else if(candidate&&candidate.pack&&candidate.file){
        reference={pack:candidate.pack,file:candidate.file,
          title:sidEntry.name||candidate.file,artist:sidEntry.author||''};
      }else if(sidEntry._hvscRef&&validRemixRef(sidEntry._hvscRef)){
        // TEST221: exact SHA-256 match against the real published HVSC bytes.
        // Never upload a duplicate asset merely because it came from a PC.
        reference={pack:sidEntry._hvscRef.pack,file:sidEntry._hvscRef.file,
          title:sidEntry.name||sidEntry.file,artist:sidEntry.author||''};
      }else{
        // Prefer a known, verifiable HVSC path over a contributed upload.
        // IMPORT SID with no HVSC match may be archived in NO HVSC.
        var originalPath=customActive?embeddedHvscPaths[index]:
          originalGamesHvscPaths[(originalList[index]||{}).file];
        if(originalPath){
          remixNotice('Checking original HVSC path for '+(sidEntry.name||sidEntry.file)+'...');
          reference=await resolveOriginalHvscPath(originalPath);
        }else if(customActive&&sidEntry.localBytes instanceof Uint8Array){
          if(sidEntry._noHvscPending)await sidEntry._noHvscPending;
          if(!sidEntry._noHvscAssetId)
            await startNoHvscArchive([sidEntry],true);
          if(!sidEntry._noHvscAssetId)
            throw Error('SID not archived. Local import is still available.');
          reference={sidId:sidEntry._noHvscAssetId,
            file:sidEntry._noHvscFile||noHvscFileName(sidEntry),
            title:sidEntry.name||sidEntry.file,artist:sidEntry.author||''};
        }else{
          throw Error('This SID has no stored NO HVSC asset or verified HVSC reference.');
        }
      }
      // Discard a late lookup when the user changes the active playlist or draft.
      if((player.sidList||[])[index]!==sidEntry||
        !remixDrafts.some(function(d){return d.id===target.id;})){
        remixNotice('Playlist changed while checking HVSC. Select the SID again.');return;
      }
      if(target.tracks.length>=2000)throw Error('Remix limit: 2000 SID.');
      if(target.tracks.some(function(t){return remixRefKey(t)===remixRefKey(reference);})){
        if(!batchMode)remixNotice('This SID is already in '+target.name+'.');return false;
      }
      // TEST248: each new SID goes FIRST in its chosen destination.
      // In a checked batch, append inside the new front block so the
      // checked tracks keep their original visible order, not reverse it.
      var insertIndex=batchMode?Math.max(0,Math.min(target.tracks.length,
        Number.isInteger(batchFrontIndex)?batchFrontIndex:0)):0;
      target.tracks.splice(insertIndex,0,Object.assign(remixCanonicalRef(reference),{
        title:reference.title||sidEntry.name||reference.file,
        artist:reference.artist||sidEntry.author||''
      }));
      if(batchMode)return true;
      preserveRemixes();renderRemixes();
      remixNotice('Added '+(reference.title||sidEntry.name||reference.file)+
        ' to '+target.name+(reference.sidId?' from NO HVSC archive.':' from HVSC.')+
        ' Playback unchanged.');
      return true;
    }catch(error){
      if(batchMode)return {error:error.message};
      remixNotice('Cannot add SID: '+error.message);
      return false;
    }
  }
  async function bulkAddCheckedSids(){
    if(batchActionBusy)return;
    var indices=checkedSidIndices();
    if(!indices.length)return;
    if(!preferredRemixDestination){
      remixNotice('Select a destination first using ADD + TO.');return;
    }
    var source=player.sidList;
    var entries=indices.map(function(i){return source[i];});
    var done=0,skipped=0,errors=0,firstError='';
    batchActionBusy=true;
    try{
      // TEST247: archive multiple imported NO HVSC binaries together, using
      // the EXISTING authorized batches and ONE beta-key dialog, never one
      // separate authorization/upload for each selected song.
      var inflight=Array.from(new Set(entries.map(function(item){
        return item&&item._noHvscPending;
      }).filter(Boolean)));
      if(inflight.length)await Promise.allSettled(inflight);
      var unarchived=entries.filter(function(item){
        return item&&item.localBytes instanceof Uint8Array&&!item._hvscRef&&
          !item._noHvscAssetId;
      });
      if(unarchived.length){
        try{
          await startNoHvscArchive(unarchived,true,function(stage,done,total){
            $('#ricoLiveStatus').text(stage+' '+done+' / '+total+' SID');
          });
        }catch(archiveError){
          remixNotice('NO HVSC batch archive not completed: '+archiveError.message+
            '. Playlist unchanged; retry + when ready.');
          return;
        }
      }
      for(var i=0;i<entries.length;i++){
        if(i%20===0&&entries.length>20)
          $('#ricoLiveStatus').text('ADDING SID '+i+' / '+entries.length);
        if(player.sidList!==source){
          firstError='Playlist changed during batch';errors++;break;
        }
        var index=source.indexOf(entries[i]);
        if(index<0){skipped++;continue;}
        var result=await addRemixTrack(index,true,done);
        if(result===true)done++;
        else if(result&&result.error){errors++;if(!firstError)firstError=result.error;}
        else skipped++;
        if(i%20===19)await new Promise(function(resolve){setTimeout(resolve,0);});
      }
      preserveRemixes();renderRemixes();
      remixNotice(done+' SID added · '+skipped+' already present'+
        (errors?' · '+errors+' failed'+(firstError?' ('+firstError+')':''):'')+
        '. Playback unchanged.');
    }finally{batchActionBusy=false;}
  }
  async function playRemixDraft(){
    var draft=selectedRemix();
    if(!draft||!draft.tracks.length){remixNotice('Select a REMIX with songs first.');return;}
    if(typeof window.ricoPlayRemixDraft!=='function'){
      remixNotice('Remix preview is not ready. Reload this page.');return;
    }
    try{
      remixNotice('Loading '+draft.name+' for preview...');
      var payload={format:'ricos-sid-playlist',version:2,
        name:draft.name.trim()||'MY REMIX',createdBy:draft.creator.trim()||'REMIX PREVIEW',
        tracks:draft.tracks.map(remixCanonicalRef)};
      var applied=await window.ricoPlayRemixDraft(payload);
      if(applied===false)return;
      closeChooseAfterPlaylistPlay(true);
      activeRemixDraftId=draft.id;
      activeLocalOrderDirty=false;
      renderLivePlaylist();
      remixNotice('Playing '+draft.name+' (unpublished draft). You can keep adding with +.');
    }catch(error){remixNotice('Could not preview remix: '+error.message);}
  }
  // TEST107: the floating player is a live, independently reordered preview.
  // PUBLISH must use *that* order, not the stale order in the creator window.
  function syncPlayingRemixOrder(draft){
    if(!draft||draft.id!==activeRemixDraftId||!activeLocalOrderDirty)return false;
    if(!activeReferenceTracks||activeReferenceTracks.length!==custom.length)
      throw Error('REMIX preview references do not match the playing list.');
    var byKey=new Map(draft.tracks.map(function(t){return [remixRefKey(t),t];}));
    var ordered=[],included=new Set();
    activeReferenceTracks.forEach(function(t){
      var k=remixRefKey(t);
      if(!byKey.has(k))throw Error('Song missing from the REMIX draft: '+t.file);
      if(included.has(k))throw Error('Duplicate song in REMIX preview.');
      ordered.push(byKey.get(k));included.add(k);
    });
    // Song additions made in the REMIX editor since PLAY are preserved.
    draft.tracks.forEach(function(t){
      var k=remixRefKey(t);
      if(!included.has(k)){ordered.push(t);included.add(k);}
    });
    draft.tracks=ordered;
    activeLocalOrderDirty=false;
    preserveRemixes();
    renderRemixes();
    renderLivePlaylist();
    return true;
  }
  // TEST118: Preserve the original D1 playlist ID when publishing a linked
  // editing draft. The public list remains unchanged until an authorized PUT
  // succeeds and its complete set of references is re-read and verified.
  async function publishPublishedChanges(draft){
    if(!draft.remoteEditId||!Array.isArray(draft.baseTracks))
      throw Error('This is not a linked published playlist draft.');
    if(remixTrackKeys(draft.tracks)===remixTrackKeys(draft.baseTracks)){
      remixNotice('No unpublished changes to '+draft.name+'.');
      return;
    }
    // All references remain within the original HVSC ZIP library, no SID data.
    var refs=draft.tracks.map(remixCanonicalRef);
    if(new Set(refs.map(function(t){return remixRefKey(t);})).size!==refs.length)
      throw Error('Duplicate SID references cannot be published.');
    await ensureBetaServerReady();
    var capabilitiesResponse=await fetch(communityWriteApi+'/capabilities',{cache:'no-store'});
    if(!capabilitiesResponse.ok)throw Error('Publication service unavailable.');
    var cap=await capabilitiesResponse.json();
    if(!cap.playlistTrackAdditions)
      throw Error('Cloudflare Worker TEST118 is not deployed yet. Your draft is saved locally; no public changes were made.');
    var endpoint=communityWriteApi+'/playlists/'+encodeURIComponent(draft.remoteEditId);
    var currentResponse=await fetch(endpoint,{cache:'no-store'});
    if(!currentResponse.ok)throw Error('Could not retrieve current published playlist.');
    var current=await currentResponse.json();
    if(!current||!Array.isArray(current.tracks)||current.name!==draft.name||
       current.createdBy!==draft.creator)
      throw Error('The published playlist metadata changed. Your draft was kept.');
    // TEST149: save the selected draft to its existing public ID.
    // Do not reject the user's edit based on an old full-track snapshot.
    // The Worker still checks the freshly read version atomically at PUT.
    if(remixTrackKeys(refs)===remixTrackKeys(current.tracks)){
      remixNotice('Already published: '+draft.name+'. Same public ID.');
      remixDrafts=remixDrafts.filter(function(item){return item!==draft;});
      if(preferredRemixDestination===draft.id)rememberRemixDestination('published:'+draft.remoteEditId);
      remixTarget='';
      preserveRemixes();renderRemixes();renderLivePlaylist();
      return;
    }
    var hash=await remixSnapshotHash(current.tracks);
    var key=await askBetaKeyDialog('SAVE');
    if(!key)return;
    remixBusy=true;renderRemixes();
    try{
      var response=await fetch(endpoint,{
        method:'PUT',
        headers:{'Content-Type':'application/json','X-Beta-Key':key},
        body:JSON.stringify({format:'ricos-sid-playlist',version:2,
          name:draft.name,createdBy:draft.creator,tracks:refs,
          contentUpdate:true,expectedBaseHash:hash})
      });
      var receipt=await response.json().catch(function(){return {};});
      if(!response.ok&&!(response.status===400&&receipt.error==='No playlist changes to save'))
        throw Error(receipt.error||'Could not publish playlist changes ('+response.status+').');
      await verifyRemoteOrder(endpoint,refs,'playlist');
      // TEST219: only an actually accepted authorized PUT changes ranking.
      if(response.ok&&receipt.updated===true&&
         typeof window.ricoPromoteEditedCommunityPlaylist==='function')
        await window.ricoPromoteEditedCommunityPlaylist(draft.remoteEditId,key);
      if(activeRemixDraftId===draft.id){
        activeRemixDraftId=null;
        activeLocalOrderDirty=false;
        // Only attach the public ID if the playing preview has matching tracks.
        var matches=activeReferenceTracks&&activeReferenceTracks.length===refs.length&&
          activeReferenceTracks.every(function(t,i){return remixRefKey(t)===remixRefKey(refs[i]);});
        activePublicPlaylist=matches?{remoteId:draft.remoteEditId,name:draft.name,
          createdBy:draft.creator,tracks:refs.slice(),originalCount:refs.length,dirtyOrder:false}:null;
      }
      remixNotice('PUBLISHED CHANGES VERIFIED: '+draft.name+' · '+refs.length+' SID. Same public ID.');
      remixDrafts=remixDrafts.filter(function(item){return item!==draft;});
      renderLivePlaylist();
      if(preferredRemixDestination===draft.id)rememberRemixDestination('published:'+draft.remoteEditId);
      remixTarget='';
      preserveRemixes();
      if(typeof window.ricoRefreshCommunityCatalog==='function'){
        try{await window.ricoRefreshCommunityCatalog();}
        catch(error){console.warn('Playlist updated; catalog refresh pending',error);}
      }
    }finally{remixBusy=false;renderRemixes();}
  }
  // TEST419: read-only recovery for a POST whose response was lost.
  // Never manufacture a new playlist if identical content already exists in D1.
  async function findExistingPublishedRemix(draft,refs){
    var catalogResponse=await communityReadWithTimeout(communityWriteApi+'/playlists',20000);
    if(!catalogResponse.ok)throw Error('Cannot check existing public playlists (HTTP '+catalogResponse.status+'). No new list was created.');
    var catalog=await catalogResponse.json();
    var candidates=(catalog.playlists||[]).filter(function(row){
      return row&&row.title===draft.name&&row.createdBy===draft.creator&&
        Number(row.tracks)===refs.length&&typeof row.id==='string'&&
        /^[a-z0-9-]{12,48}$/.test(row.id);
    });
    for(var i=0;i<candidates.length;i++){
      var check=await communityReadWithTimeout(communityWriteApi+'/playlists/'+encodeURIComponent(candidates[i].id),20000);
      if(!check.ok)continue;
      var data=await check.json();
      if(Array.isArray(data.tracks)&&data.tracks.length===refs.length&&
         data.tracks.every(function(t,index){return remixRefKey(t)===remixRefKey(refs[index]);}))
        return candidates[i].id;
    }
    return '';
  }
  // No new key or storage system: verify the already archived NO HVSC IDs.
  async function checkRemixSidReferences(refs){
    var ids=refs.filter(function(r){return !!r.sidId;});
    if(!ids.length)return;
    var response=await communityReadWithTimeout(communityWriteApi+'/no-hvsc',20000);
    if(!response.ok)throw Error('Cannot verify NO HVSC archive (HTTP '+response.status+').');
    var catalog=await response.json();
    if(!catalog||!Array.isArray(catalog.tracks))
      throw Error('NO HVSC archive returned an invalid response.');
    var known=new Set(catalog.tracks.map(function(r){return r.sidId;}));
    var missing=ids.filter(function(r){return !known.has(r.sidId);});
    if(missing.length)throw Error(missing.length+' SID not archived in NO HVSC. First missing: '+
      missing[0].file+'. Draft preserved; no publication attempted.');
  }
  async function publishRemix(id){
    var draft=id ? remixDrafts.find(function(d){return d.id===id;}) : selectedRemix();
    if(remixBusy||!draft)return;
    if(!id){
      draft.name=$('#ricoRemixName').val().trim();
      draft.creator=$('#ricoRemixCreator').val().trim();
    }
    draft.name=draft.name.trim();draft.creator=draft.creator.trim();
    if(!draft.name||!draft.creator){remixNotice('Enter remix name and creator first.');return;}
    if(!draft.tracks.length){remixNotice('Add some SID using + before publishing.');return;}
    if(!draft.remoteEditId&&draft.tracks.length>500){remixNotice('Maximum 500 SID for a NEW Community playlist. Existing public playlists are unaffected.');return;}
    try{
      // Crucial: publish the order visible in the floating playlist,
      // even if the visitor did not press its local SAVE first.
      syncPlayingRemixOrder(draft);
    }catch(error){remixNotice('Cannot publish this order: '+error.message);return;}
    preserveRemixes();
    if(draft.remoteEditId){
      try{await publishPublishedChanges(draft);}
      catch(error){remixNotice('PUBLISH CHANGES failed: '+error.message);}
      return;
    }
    var key=await askBetaKeyDialog('PUBLISH');
    if(!key)return;
    remixBusy=true;renderRemixes();
    remixNotice('PUBLISHING '+draft.name+' · checking Cloudflare…');
    try{
      await ensureBetaServerReady();
      var expectedDraftRefs=draft.tracks.map(remixCanonicalRef);
      if(!expectedDraftRefs.every(validRemixRef))
        throw Error('Invalid SID reference in this draft. No changes made.');
      if(new Set(expectedDraftRefs.map(remixRefKey)).size!==expectedDraftRefs.length)
        throw Error('Duplicate SID references in this draft. No changes made.');
      remixNotice('PUBLISHING '+draft.name+' · checking NO HVSC archive…');
      await checkRemixSidReferences(expectedDraftRefs);
      var remoteId=draft.pendingPublishedId||'';
      var remoteUrl='';
      if(!remoteId){
        remixNotice('PUBLISHING '+draft.name+' · checking existing playlists to avoid duplicates…');
        remoteId=await findExistingPublishedRemix(draft,expectedDraftRefs);
        if(remoteId){
          draft.pendingPublishedId=remoteId;
          preserveRemixes();
          remixNotice('FOUND ALREADY PUBLISHED · verifying existing playlist…');
        }
      }
      if(!remoteId){
        // TEST418: do not leave a 100+ SID playlist spinning indefinitely.
        // A timed-out POST may have reached D1: preserve the draft and do NOT retry automatically.
        var publishAbort=new AbortController();
        var publishTimeout=setTimeout(function(){publishAbort.abort();},25000);
        var response;
        try{
          remixNotice('PUBLISHING '+draft.name+' · sending '+expectedDraftRefs.length+' SID to Cloudflare…');
          response=await fetch(communityWriteApi+'/playlists',{
            method:'POST',headers:{'Content-Type':'application/json','X-Beta-Key':key},
            body:JSON.stringify({format:'ricos-sid-playlist',version:2,name:draft.name,
              createdBy:draft.creator,tracks:expectedDraftRefs}),signal:publishAbort.signal
          });
        }catch(sendError){
          if(sendError&&sendError.name==='AbortError')
            throw Error('Cloudflare did not respond within 25 seconds. Publication is UNCONFIRMED; check the public catalog before trying again, to avoid duplicate playlists.');
          throw Error('Cannot reach Cloudflare: '+(sendError&&sendError.message||sendError));
        }finally{clearTimeout(publishTimeout);}
        remixNotice('PUBLISHING '+draft.name+' · checking server response…');
        // TEST413: the Worker can return a non-JSON error (for example a
        // resource limit). Always show the actual HTTP status to the user.
        var rawPublishResponse=await response.text(),result;
        try{result=JSON.parse(rawPublishResponse);}
        catch(parseError){result={error:rawPublishResponse.slice(0,240)||'Empty server response'};}
        if(!response.ok){
          var detail=result.error||'Remix publication failed.';
          if(response.status===403)detail+=' Check that PUBLISH uses the original beta key (BETA_EDIT_KEY); the GitHub deploy token is not the publishing key.';
          throw Error(detail+' (HTTP '+response.status+')');
        }
        if(!result.id)throw Error('Server accepted publication but did not return its ID.');
        remoteId=result.id;
        remixNotice('SAVED IN D1 · verifying '+expectedDraftRefs.length+' SID…');
        // Keep the ID in the draft until GET confirms the stored order.
        // A temporary failure must never trigger a second POST/duplicate list.
        draft.pendingPublishedId=remoteId;
        preserveRemixes();
      }
      remoteUrl=communityWriteApi+'/playlists/'+encodeURIComponent(remoteId);
      try{
        await verifyRemoteOrder(remoteUrl,expectedDraftRefs,'playlist');
      }catch(verifyError){
        // An existing ID may have the previous order (e.g. after an earlier
        // partial publish). Correct the same published playlist, never duplicate.
        var put=await fetch(remoteUrl,{
          method:'PUT',headers:{'Content-Type':'application/json','X-Beta-Key':key},
          body:JSON.stringify({format:'ricos-sid-playlist',version:2,
            name:draft.name,createdBy:draft.creator,tracks:expectedDraftRefs})
        });
        var changed=await put.json();
        if(!put.ok&&!(put.status===400&&changed.error==='No playlist changes to save'))
          throw Error('Published order could not be corrected: '+(changed.error||put.status));
        await verifyRemoteOrder(remoteUrl,expectedDraftRefs,'playlist');
      }
      if(activeRemixDraftId===draft.id){
        // Do not bind a partial playback preview to a longer published list.
        var samePlayingOrder=activeReferenceTracks &&
          activeReferenceTracks.length===expectedDraftRefs.length&&
          activeReferenceTracks.every(function(t,i){
            return remixRefKey(t)===remixRefKey(expectedDraftRefs[i]);
          });
        activePublicPlaylist=samePlayingOrder?{remoteId:remoteId,name:draft.name,
          createdBy:draft.creator,tracks:expectedDraftRefs.slice(),
          originalCount:expectedDraftRefs.length,dirtyOrder:false}:null;
        activeRemixDraftId=null;
        activeLocalOrderDirty=false;
        renderLivePlaylist();
      }
      // Shared catalog ordering is updated only AFTER the new playlist was
      // verified from D1; no change to its internal SID order or public ID.
      var newListOnTop=typeof window.ricoPromoteNewCommunityPlaylist==='function'&&
        await window.ricoPromoteNewCommunityPlaylist(remoteId,key);
      if(communityNewestDraftId===draft.id)communityNewestDraftId='';
      remixNotice('PUBLISHED AND VERIFIED: '+draft.name+' · '+expectedDraftRefs.length+
        ' SID in the correct order.'+(newListOnTop?' · FIRST IN COMMUNITY':' · COMMUNITY ORDER PENDING'));
      remixDrafts=remixDrafts.filter(function(d){return d!==draft;});
      if(preferredRemixDestination===draft.id)rememberRemixDestination('published:'+remoteId);
      remixTarget='';
      preserveRemixes();
      if(typeof window.ricoRefreshCommunityCatalog==='function'){
        try{await window.ricoRefreshCommunityCatalog();}
        catch(refreshError){console.warn('Published successfully, catalog refresh failed',refreshError);}
      }
    }catch(error){
      var publishError=draft.pendingPublishedId
        ? 'Playlist created, but order NOT VERIFIED: '+error.message+' Retry PUBLISH to verify/update the SAME playlist.'
        : 'Remix not published: '+error.message;
      remixNotice(publishError);
      // The remix status element is hidden when COMMUNITY PLAYLISTS is open.
      // Do not silently leave the PUBLISH button on screen after failure.
      window.alert(publishError);
    }
    finally{remixBusy=false;renderRemixes();}
  }
  restoreRemixes();
  (function initRemixControls(){
    var toggle=$('#ricoRemixToggle'),target=$('#ricoRemixTarget');
    if(!toggle.length)return;
    // TEST119: the bottom REMIX PLAYLIST button and the floating REMIX
    // PLAYLIST button open the same editor, without creating extra drafts.
    toggle.add($('#ricoRemixToolbar')).on('click',function(event){
      event.preventDefault();event.stopPropagation();createRemix();
    });
    $('#ricoRemixCancel').on('click',function(event){
      event.preventDefault();event.stopPropagation();
      cancelNewRemix();
    });
    // Capture Esc before the existing input keyboard handlers stop bubbling.
    document.addEventListener('keydown',function(event){
      if(event.key==='Escape'&&creatingNewRemix){
        event.preventDefault();event.stopPropagation();
        cancelNewRemix();
      }
    },true);
    $('#ricoRemixClose').on('click',function(event){
      event.preventDefault();event.stopPropagation();
      if(creatingNewRemix)finishNewRemix();
      else{remixOpen=false;preserveRemixes();renderRemixes();}
      if(!remixOpen&&typeof window.ricoOpenCommunityFromRemix==='function')
        window.ricoOpenCommunityFromRemix();
    });
    target.on('change',function(event){
      event.stopPropagation();selectRemixDestination(this.value);
    });
    $('#ricoRemixDiscard').on('click',function(event){
      event.stopPropagation();
      var draft=selectedRemix();
      if(!draft||!draft.remoteEditId)return;
      if(!window.confirm('Discard the unpublished edits to '+draft.name+'? Its public playlist will stay unchanged.'))return;
      remixDrafts=remixDrafts.filter(function(item){return item!==draft;});
      remixTarget='';preserveRemixes();renderRemixes();
      remixNotice('Unpublished changes discarded. Public playlist was not modified.');
    });
    $('#ricoRemixName,#ricoRemixCreator').on('pointerdown mousedown',function(event){
      event.stopPropagation();
    });
    $('#ricoRemixPublish').on('click',function(event){event.stopPropagation();publishRemix();});
    window.ricoPublishRemixDraft=publishRemix;
    window.ricoOpenRemixDraft=function(id){
      if(!remixDrafts.some(function(d){return d.id===id;}))return;
      remixTarget=id;remixOpen=true;preserveRemixes();renderRemixes();
    };
    window.ricoPlayRemixDraftFromCommunity=function(id){
      if(!remixDrafts.some(function(d){return d.id===id;}))return;
      remixTarget=id;preserveRemixes();renderRemixes();playRemixDraft();
    };
    $('#ricoRemixPlay').on('click',function(event){event.stopPropagation();playRemixDraft();});
    $('#ricoRemixName,#ricoRemixCreator').on('input',function(){
      if(creatingNewRemix)return;
      var current=selectedRemix();if(!current||current.remoteEditId)return;
      current.name=$('#ricoRemixName').val().slice(0,100);
      current.creator=$('#ricoRemixCreator').val().slice(0,60);
      preserveRemixes();
      if(typeof window.ricoRenderRemixCommunityRows==='function')window.ricoRenderRemixCommunityRows();
      var opt=target.find('option:selected');
      if(opt.length)opt.text(current.name||'UNTITLED');
    });
    $('#ricoRemixEditor').on('mousedown mouseup pointerdown pointerup keydown keyup keypress',function(event){
      if(event.target.tagName==='INPUT'||event.target.tagName==='SELECT')event.stopPropagation();
    });
    // TEST67 floating creator: independent drag by titlebar; inputs stay editable.
    (function(){
      var panel=document.getElementById('ricoRemixEditor');
      var bar=document.getElementById('ricoRemixFloatHeader');
      if(!panel||!bar)return;
      var drag=null;
      bar.addEventListener('pointerdown',function(e){
        if(e.button!==0||e.target.closest('button'))return;
        var rect=panel.getBoundingClientRect();
        drag={x:e.clientX,y:e.clientY,left:rect.left,top:rect.top};
        if(bar.setPointerCapture)bar.setPointerCapture(e.pointerId);
        e.preventDefault();e.stopPropagation();
      });
      bar.addEventListener('pointermove',function(e){
        if(!drag)return;
        var left=Math.max(0,Math.min(window.innerWidth-panel.offsetWidth,drag.left+e.clientX-drag.x));
        var top=Math.max(0,Math.min(window.innerHeight-45,drag.top+e.clientY-drag.y));
        panel.style.left=left+'px';panel.style.top=top+'px';
        panel.style.transform='none';e.stopPropagation();
      });
      bar.addEventListener('pointerup',function(e){drag=null;e.stopPropagation();});
      bar.addEventListener('pointercancel',function(){drag=null;});
    })();
    renderRemixes();
  })();

  // TEST122: cheap playback/selection paint for a thousand-plus SID list.
  // Rebuilding 1,376 interactive DOM rows right at the click interrupts the
  // browser's ScriptProcessor callback and can sound like a stuck SID note.
  function paintLargePlaylistMarkers(allowXP){
    var painted=largePlaylistPainted;
    var scroller=document.getElementById('ricoLivePlaylistItems');
    var list=player.sidList||[];
    // TEST344: allow the already-verified lightweight row-marker updater
    // for ordinary-size lists ONLY when explicitly called from playback
    // paths in XP mode. Structural operations still perform a full render.
    var xpFast=allowXP&&window.SpotySidLegacy&&window.SpotySidLegacy.enabled;
    if(!painted||!scroller||(!xpFast&&(!activeReferenceStream||list.length<1000))||
       painted.stream!==activeReferenceStream||painted.list!==list||
       painted.revision!==largePlaylistStructureRevision||
       painted.count!==list.length||
       (painted.rowsByIndex?painted.rowsByIndex.length!==list.length:
         scroller.children.length!==list.length))return false;
    var active=typeof player.sidListIndex==='number'?player.sidListIndex:-1;
    var selected=typeof selectedLiveIndex==='number'?selectedLiveIndex:-1;
    var queued=typeof queuedLiveIndex==='number'?queuedLiveIndex:-1;
    var changed=new Set([painted.active,painted.selected,painted.queued,active,selected,queued]);
    changed.forEach(function(index){
      if(index<0||index>=list.length)return;
      var wrapper=painted.rowsByIndex?painted.rowsByIndex[index]:scroller.children[index];
      var row=wrapper&&(wrapper.matches('.rico-live-row')?wrapper:wrapper.querySelector('.rico-live-row'));
      if(!row)return;
      var nowActive=index===active,nowSelected=index===selected,nowQueued=index===queued;
      row.classList.toggle('rico-live-active',nowActive);
      row.classList.toggle('rico-live-selected',nowSelected);
      row.classList.toggle('rico-live-queued',nowQueued);
      // TEST379: keep highlight slot in sync even on older browsers whose
      // CSS does not support :has(). This is only a cheap class change.
      if(wrapper&&wrapper!==row){
        wrapper.classList.toggle('rico-live-edit-active',nowActive);
        wrapper.classList.toggle('rico-live-edit-selected',nowSelected);
        wrapper.classList.toggle('rico-live-edit-queued',nowQueued);
      }
      if(nowActive)row.setAttribute('aria-current','true');
      else row.removeAttribute('aria-current');
      var currentMark=row.querySelector('.rico-live-current');
      if(nowActive&&!currentMark){
        currentMark=document.createElement('span');currentMark.className='rico-live-current';
        currentMark.textContent='▶';row.appendChild(currentMark);
      }else if(!nowActive&&currentMark)currentMark.remove();
      var queuedMark=row.querySelector('.rico-live-next');
      if(nowQueued&&!queuedMark){
        queuedMark=document.createElement('span');queuedMark.className='rico-live-next';
        queuedMark.textContent='›';row.appendChild(queuedMark);
      }else if(!nowQueued&&queuedMark)queuedMark.remove();
      // The active SID's actual header may replace its temporary file label.
      if(nowActive){
        var item=list[index],title=row.querySelector('.rico-live-title');
        if(item&&title)title.textContent=(item.name||item.file||'SID')+
          ' — '+formatArtistCredit(item.author||'Unknown artist');
      }
    });
    painted.active=active;painted.selected=selected;painted.queued=queued;
    if(followPlayingRowOnce&&liveVisible&&active>=0){
      followPlayingRowOnce=false;
      var node=painted.rowsByIndex?painted.rowsByIndex[active]:scroller.children[active],
        view=node&&node.getBoundingClientRect(),
        box=scroller.getBoundingClientRect();
      if(view){
        if(view.top<box.top)scroller.scrollTop-=box.top-view.top+4;
        else if(view.bottom>box.bottom)scroller.scrollTop+=view.bottom-box.bottom+4;
      }
    }
    return true;
  }

  function renderPlaybackStatus(){
    if(communityBrowsePreview)return; // Music continues under independent browsing.
    // TEST348: the initial XP long-list painter is already drawing rows
    // incrementally. Let it finish rather than throw away its work and
    // synchronously rebuilding the whole playlist after playSong().
    if(xpLivePaintPending&&xpLivePaintList===player.sidList&&
       xpLivePaintRevision===largePlaylistStructureRevision)return;
    // TEST344: neither click nor AUTO may rebuild 50/100/500 DOM rows in
    // the middle of the ScriptProcessor audio stream on slow Windows XP PCs.
    // Reuse TEST122's existing row-marker update without changing list order.
    if(window.SpotySidLegacy&&window.SpotySidLegacy.enabled&&
       !landingPlaylists&&!activeCsdbRankDisplay&&paintLargePlaylistMarkers(true)){
      // A selective reSIDfp route can change between two songs of one list.
      var routeInfo=customActive&&window.RicoLftMode;
      var ray=routeInfo&&window.RicoLftMode.playingRay();
      var lft=routeInfo&&!ray&&window.RicoLftMode.playingApproved();
      var title=customActive?(loadedPlaylistTitle||'CUSTOM PLAYLIST'):'GAMES';
      $('#ricoLivePlaylistTitle').text(title+
        (ray?' · RAY MANTA MODE ON':lft?' · LFT MODE ON':''));
      return;
    }
    renderLivePlaylist();
  }

  function noHvscArtistLabel(value){
    var label=formatArtistCredit(String(value||'').trim());
    if(!label||/^(?:unknown(?: artist)?|<\?>|\?+|n\/?a|unidentified|loading.*|unavailable.*)$/i.test(label))
      return 'Unknown';
    return label;
  }
  function buildNoHvscArtistGroups(list){
    if(!activePublicCollection||activePublicCollection.id!==NO_HVSC_COLLECTION_ID||
       !activeReferenceTracks||activeReferenceTracks.length!==list.length)return null;
    var groups=new Map(),authors=activePublicCollection.artistBySidId||{};
    list.forEach(function(item,index){
      var ref=activeReferenceTracks[index];
      var artist=ref&&ref.sidId?(NO_HVSC_ARTIST_OVERRIDES[ref.sidId]||authors[ref.sidId]):'';
      var label=noHvscArtistLabel(artist||(item&&item.author));
      var key=label.toLocaleLowerCase();
      if(!groups.has(key))groups.set(key,{label:label,indices:[]});
      groups.get(key).indices.push(index);
    });
    return Array.from(groups.values()).sort(function(a,b){
      if(a.label==='Unknown')return 1;
      if(b.label==='Unknown')return -1;
      return a.label.localeCompare(b.label,undefined,{sensitivity:'base'});
    });
  }
  // TEST410: resolve song titles and composers from lightweight HVSC
  // catalog JSON before opening a second playlist. No ZIP decompression.
  var ricoBrowseShelfMetadata=new Map(),ricoBrowseRequestTicket=0;
  function ricoMetadataShelfUrl(ref){
    if(!ref||typeof ref.pack!=='string')return '';
    var m=/^library\/packs\/musicians\/([A-Za-z0-9_-]+)\/[^/]+\.zip$/.exec(ref.pack);
    if(m)return 'library/data/musicians-'+m[1]+'.json';
    m=/^library\/packs\/demos\/([A-Za-z0-9_-]+)\.zip$/.exec(ref.pack);
    if(m)return 'library/data/demos-'+m[1]+'.json';
    return '';
  }
  function ricoMetadataKey(ref){
    return String(ref.pack||'')+'\n'+String(ref.file||'');
  }
  function ricoShelfMetadata(url){
    var cached=ricoBrowseShelfMetadata.get(url);
    if(cached)return cached;
    var promise=fetch(url).then(function(response){
      if(!response.ok)throw Error('HVSC metadata unavailable');
      return response.json();
    }).then(function(data){
      var matches=new Map();
      if(!data||!Array.isArray(data.sections))return matches;
      data.sections.forEach(function(section){
        if(!section||!Array.isArray(section.tracks))return;
        section.tracks.forEach(function(t){
          if(!t||!t.file)return;
          var pack=t.pack||section.pack;
          if(pack)matches.set(pack+'\n'+t.file,t);
        });
      });
      return matches;
    }).catch(function(error){
      ricoBrowseShelfMetadata.delete(url);
      console.warn('HVSC metadata lookup deferred:',url,error);
      return null;
    });
    ricoBrowseShelfMetadata.set(url,promise);
    if(ricoBrowseShelfMetadata.size>18)
      ricoBrowseShelfMetadata.delete(ricoBrowseShelfMetadata.keys().next().value);
    return promise;
  }
  // NO HVSC references have no HVSC shelf. Read their PSID/RSID header
  // once before displaying the playlist; do not play or decode SID audio.
  var ricoBrowseAssetHeaders=new Map();
  function ricoAssetHeaderMetadata(ref){
    if(!ref||!ref.sidId||!/^[a-f0-9]{64}$/.test(ref.sidId))
      return Promise.resolve(null);
    var cached=ricoBrowseAssetHeaders.get(ref.sidId);
    if(cached)return cached;
    var job=fetch(communityWriteApi+'/sid-assets/'+ref.sidId).then(
      async function(response){
        if(!response.ok)throw Error('NO HVSC metadata unavailable');
        var buffer=await response.arrayBuffer();
        var head=new Uint8Array(buffer,0,Math.min(128,buffer.byteLength));
        var parsed=parseSID(head,{name:ref.file||'SID',size:buffer.byteLength});
        return parsed?{title:parsed.name,artist:parsed.author}:null;
      }).catch(function(error){
        ricoBrowseAssetHeaders.delete(ref.sidId);
        console.warn('NO HVSC header lookup deferred:',error);
        return null;
      });
    ricoBrowseAssetHeaders.set(ref.sidId,job);
    if(ricoBrowseAssetHeaders.size>192)
      ricoBrowseAssetHeaders.delete(ricoBrowseAssetHeaders.keys().next().value);
    return job;
  }
  async function ricoCompletePlaylistLabels(data){
    if(!data||data.version!==2||!Array.isArray(data.tracks))return;
    var groups=new Map();
    data.tracks.forEach(function(ref){
      if(!ref||typeof ref!=='object')return;
      if(ref.title&&(ref.artist||ref.author)){
        ref._ricoCatalogMetadata=true;
        return;
      }
      var url=ricoMetadataShelfUrl(ref);
      if(!url)return;
      if(!groups.has(url))groups.set(url,[]);
      groups.get(url).push(ref);
    });
    var pending=Array.from(groups.entries()),position=0;
    async function worker(){
      while(position<pending.length){
        var task=pending[position++],matches=await ricoShelfMetadata(task[0]);
        if(!matches)continue;
        task[1].forEach(function(ref){
          var found=matches.get(ricoMetadataKey(ref));
          if(!found)return;
          if(!ref.title&&found.title)ref.title=found.title;
          if(!ref.artist&&!ref.author&&found.author)ref.artist=found.author;
          if(ref.title&&(ref.artist||ref.author))ref._ricoCatalogMetadata=true;
        });
        // Yield between shelves, leaving ScriptProcessor some headroom.
        if(position<pending.length)await new Promise(function(done){
          setTimeout(done,0);
        });
      }
    }
    await Promise.all([worker(),worker()]);
    // SID assets not present in the HVSC shelves are only read for their
    // tiny PSID/RSID headers. At most two in flight, before rows are shown.
    var assets=data.tracks.filter(function(ref){
      return ref&&ref.sidId&&!(ref.title&&(ref.artist||ref.author));
    });
    var assetPos=0;
    async function assetWorker(){
      while(assetPos<assets.length){
        var ref=assets[assetPos++],meta=await ricoAssetHeaderMetadata(ref);
        if(!meta)continue;
        if(!ref.title&&meta.title)ref.title=meta.title;
        if(!ref.artist&&!ref.author&&meta.artist)ref.artist=meta.artist;
        if(ref.title&&(ref.artist||ref.author))ref._ricoCatalogMetadata=true;
        if(assetPos<assets.length)await new Promise(function(done){
          setTimeout(done,0);
        });
      }
    }
    if(assets.length)await Promise.all([assetWorker(),assetWorker()]);
  }
  // TEST386: the Community NAME and PLAY use the same ORIGINAL playlist row
  // renderer. Silent browsing only substitutes metadata for painting; it
  // never changes the playing SID, its engine, its timers, or the loaded list.
  // TEST387: reuse the proven loader functions from the inner persistence
  // module; browser only opens the same playlist presentation without audio.
  var browseReferenceStreamFactory=null,browseSidDecode=null;
  var communityBrowsePreview=null,communityBrowsePaintToken=0;
  // TEST401: keep the first live window intact; browse another playlist
  // by NAME in a separate window, without touching the SID player.
  var ricoPrimaryBrowseKey='';
  var ricoSecondaryHost=null,ricoSecondaryPreview=null;
  var ricoPrimaryOriginalStyle=null,ricoSecondaryPaintId=0;
  // TEST403: the original playlist remains visible after playback is
  // deliberately transferred to a song in the SECOND window.
  var ricoPinnedFirstHost=null,ricoSecondaryPromotion=null;
  // TEST431: independent ADD + TO in the second/inactive playlist.
  // The selector and + button edit the same private REMIX draft as the main
  // window, without starting a song, resetting SID output or replacing A.
  function ricoRefreshInactiveDestinations(select){
    // B is populated before its shadow host is attached to the document.
    // Do not defer initialization based on isConnected; otherwise a cloned
    // disabled selector stays locked until a browser-dependent hover event.
    if(!select)return;
    var requested=select.value||preferredRemixDestination;
    var main=document.getElementById('ricoRemixTarget');
    select.textContent='';
    var empty=document.createElement('option');
    empty.value='';empty.textContent='SELECT DESTINATION';
    select.appendChild(empty);
    remixDrafts.forEach(function(d){
      var option=document.createElement('option');
      option.value=d.id;option.textContent=d.name;
      select.appendChild(option);
    });
    var group=document.createElement('optgroup');
    group.label='PUBLISHED PLAYLISTS';
    var known=new Set();
    publishedRemixChoices.forEach(function(entry){
      if(!entry||!entry.id||known.has(entry.id))return;
      known.add(entry.id);
      var option=document.createElement('option');
      option.value='published:'+entry.id;
      option.textContent=entry.title;group.appendChild(option);
    });
    // When A is playing a public playlist it MUST remain selectable from B,
    // even if the catalog fetched its destination choices asynchronously.
    var current=ricoCurrentWindowSource&&ricoCurrentWindowSource.item;
    if(current&&current.remoteId&&!known.has(current.remoteId)){
      var activeOption=document.createElement('option');
      activeOption.value='published:'+current.remoteId;
      activeOption.textContent=current.title||current.name||'PLAYING PLAYLIST A';
      group.insertBefore(activeOption,group.firstChild);
    }
    if(group.children.length)select.appendChild(group);
    var related=remixDrafts.find(function(d){
      return requested==='published:'+d.remoteEditId||requested===d.id;
    });
    var preference=related?related.id:requested;
    select.value=Array.prototype.some.call(select.options,function(o){
      return o.value===preference;
    })?preference:'';
    select.disabled=false;
    select.removeAttribute('aria-disabled');
    select.style.pointerEvents='auto';
    if(main&&main.disabled)select.title='Choose a private or published playlist to add SID';
  }
  function ricoBindInactiveDestination(select,status,count){
    if(!select||select.dataset.ricoDestinationWired)return;
    select.dataset.ricoDestinationWired='true';
    function refresh(){ricoRefreshInactiveDestinations(select);}
    refresh();
    // Legacy global handlers must not intercept the dropdown's mouse/keys.
    ['pointerdown','mousedown','mouseup','click','keydown','keyup'].forEach(function(type){
      select.addEventListener(type,function(event){event.stopPropagation();});
    });
    // Refresh BEFORE opening, not during the native select's pointerdown.
    // Replacing its options mid-click can prevent some browsers opening it.
    select.addEventListener('focus',refresh);
    select.addEventListener('pointerenter',refresh);
    select.addEventListener('change',async function(event){
      event.stopPropagation();
      var chosen=select.value;
      select.disabled=true;
      if(status)status.textContent=chosen?'Preparing destination…':'Choose ADD + TO destination';
      try{
        await selectRemixDestination(chosen);
        refresh();
        if(count)count.textContent=$('#ricoRemixCount').text();
        if(status)status.textContent=chosen?'Destination selected · use + to add SID':
          'Choose ADD + TO destination';
      }catch(error){
        if(status)status.textContent='Destination unavailable: '+error.message;
      }finally{select.disabled=false;}
    });
  }
  async function ricoAddInactiveReference(track,entry,notice){
    function message(text){if(typeof notice==='function')notice(text);}
    if(!track||!entry||!validRemixRef(track)){
      message('This SID reference cannot be added.');return false;
    }
    var chosen=preferredRemixDestination;
    if(!chosen){message('Select a playlist in ADD + TO first.');return false;}
    var destination=remixDrafts.find(function(d){
      return d.id===chosen||
        (d.remoteEditId&&chosen==='published:'+d.remoteEditId);
    });
    if(!destination&&chosen.indexOf('published:')===0){
      message('Preparing the published destination without changing playback…');
      try{
        await beginPublishedEdit(chosen.slice('published:'.length),false);
      }catch(error){message('Could not open destination: '+error.message);return false;}
      // The listener may have selected a different target while D1 loaded.
      if(preferredRemixDestination!==chosen){
        message('Destination changed. Select the song again.');return false;
      }
      destination=remixDrafts.find(function(d){return d.remoteEditId===
        chosen.slice('published:'.length);});
    }
    if(!destination){message('Select a valid destination first.');return false;}
    if(destination.tracks.length>=2000){
      message('Destination already contains 2000 SID.');return false;
    }
    var ref=Object.assign(remixCanonicalRef(track),{
      title:entry.name||entry.file||track.file,
      artist:entry.author||entry.artist||track.artist||''
    });
    if(destination.tracks.some(function(t){return remixRefKey(t)===remixRefKey(ref);})){
      message('SID already exists in '+destination.name+'.');return false;
    }
    destination.tracks.unshift(ref); // TEST248: new SID goes first.
    preserveRemixes();renderRemixes();
    message('Added '+ref.title+' to '+destination.name+
      '. A keeps playing; use REPUBLISH to save public changes.');
    return true;
  }
  // TEST406: every visible playlist can ask the same audio player to load a
  // song. The inactive window retains its own source and row indices.
  var ricoCurrentWindowSource=null,ricoInactiveWindowSource=null;
  var ricoPinnedReturnPromotion=null,ricoPinnedSongSwitchPending=false;
  // TEST409: a full cloneNode(true) of 100/500/1000 playlist rows freezes
  // the main thread while the SID output still uses ScriptProcessor.
  // Copy the fixed chrome once and paint each inactive playlist in small
  // batches. This preserves the exact original controls and song order.
  function ricoClonePinnedPanel(primary){
    var clone=primary.cloneNode(false);
    var sourceRows=primary.querySelector('#ricoLivePlaylistItems');
    Array.prototype.forEach.call(primary.children,function(child){
      clone.appendChild(child.cloneNode(child!==sourceRows));
    });
    var dest=clone.querySelector('#ricoLivePlaylistItems');
    if(!sourceRows||!dest)return clone;
    var originals=Array.prototype.slice.call(sourceRows.children);
    var originalScroll=sourceRows.scrollTop;
    var cursor=0;
    function appendSome(limit){
      var end=Math.min(originals.length,cursor+limit);
      for(;cursor<end;cursor++){
        var node=originals[cursor].cloneNode(true);
        // Inactive list cannot retain a falsely active PLAY/next marker.
        var flags=node.querySelectorAll('.rico-live-current,.rico-live-next');
        for(var i=0;i<flags.length;i++)flags[i].remove();
        var active=node.querySelectorAll('.rico-live-active,.rico-live-edit-active');
        for(var j=0;j<active.length;j++)
          active[j].classList.remove('rico-live-active','rico-live-edit-active');
        dest.appendChild(node);
      }
      if(dest.scrollHeight)dest.scrollTop=originalScroll;
    }
    // Enough rows to show the list immediately; the rest never block audio.
    appendSome(Math.min(12,originals.length));
    function remaining(){
      if(!clone.isConnected)return;
      if(ricoAudioNeedsHeadroom()){
        setTimeout(remaining,260);
        return;
      }
      appendSome(8);
      if(cursor<originals.length)setTimeout(remaining,95);
    }
    if(cursor<originals.length)setTimeout(remaining,120);
    return clone;
  }
  // TEST425: allocate header pixels from the full, intrinsic text widths.
  // Priority: actual playlist name -> full creator -> optional SID count.
  // Previous flex grow claimed spare space for the title, while the creator
  // still showed ellipses after the window was widened. The width is now
  // recalculated for EACH window whenever its size or text changes.
  function ricoFitPlaylistHeader(panel){
    if(!panel||!panel.isConnected)return;
    var header=panel.querySelector('#ricoLivePlaylistHeader');
    var heading=panel.querySelector('.rico-live-heading');
    var title=panel.querySelector('#ricoLivePlaylistTitle');
    var count=panel.querySelector('#ricoLiveCount');
    var credits=panel.querySelector('#ricoLivePlaylistCredits');
    var creator=panel.querySelector('#ricoLivePlaylistCreator');
    var actions=panel.querySelector('.rico-live-head-actions');
    if(!header||!heading||!title||!count||!credits||!creator||!actions)return;
    // Clear old state first, including a previously hidden SID count.
    panel.removeAttribute('data-rico-name-priority');
    if(!header.clientWidth)return;
    function numberPx(value){return parseFloat(value)||0;}
    function fullTextWidth(node){
      if(!node.textContent)return 0;
      var range=node.ownerDocument.createRange();
      range.selectNodeContents(node);
      return Math.ceil(range.getBoundingClientRect().width)+2;
    }
    var style=getComputedStyle(header);
    var padding=numberPx(style.paddingLeft)+numberPx(style.paddingRight);
    var gap=numberPx(style.columnGap||style.gap);
    var headingStyle=getComputedStyle(heading);
    var innerGap=numberPx(headingStyle.columnGap||headingStyle.gap);
    var titleWidth=fullTextWidth(title);
    var countWidth=fullTextWidth(count);
    var creatorWidth=fullTextWidth(creator);
    var actionsWidth=actions.getBoundingClientRect().width;
    // Reserve the action buttons at their natural size, never shrink them.
    var withCreator=Math.max(0,Math.floor(header.clientWidth-padding-
      actionsWidth-2*gap-2));
    var allNeeded=titleWidth+creatorWidth+(countWidth?countWidth+innerGap:0);
    var headingWidth=titleWidth,creditsWidth=0;
    if(withCreator>=allNeeded){
      headingWidth=titleWidth+(countWidth?countWidth+innerGap:0);
      creditsWidth=creatorWidth;
    }else if(withCreator>=titleWidth+55&&creatorWidth){
      // Creator gets every spare pixel. Count is lower priority and hidden
      // until both strings AND the count fit without ellipsis.
      panel.setAttribute('data-rico-name-priority','hide-count');
      headingWidth=titleWidth;
      creditsWidth=Math.min(creatorWidth,withCreator-titleWidth);
    }else{
      // Narrow window: keep name (+ count if possible), hide creator first.
      var withoutCreator=Math.max(0,Math.floor(header.clientWidth-padding-
        actionsWidth-gap-2));
      if(withoutCreator>=titleWidth+countWidth+innerGap){
        panel.setAttribute('data-rico-name-priority','hide-creator');
        headingWidth=titleWidth+countWidth+innerGap;
      }else{
        panel.setAttribute('data-rico-name-priority','title-only');
        headingWidth=Math.min(titleWidth,withoutCreator);
      }
    }
    // Explicit measured widths are necessary: flex:1 on the heading used to
    // steal the newly available pixels from the curator label.
    heading.style.flex='0 0 '+Math.max(0,headingWidth)+'px';
    heading.style.width=Math.max(0,headingWidth)+'px';
    credits.style.flex='0 0 '+Math.max(0,creditsWidth)+'px';
    credits.style.width=Math.max(0,creditsWidth)+'px';
  }
  function ricoScheduleHeaderFit(panel){
    if(!panel||panel._ricoHeaderFitPending)return;
    panel._ricoHeaderFitPending=true;
    requestAnimationFrame(function(){
      panel._ricoHeaderFitPending=false;
      ricoFitPlaylistHeader(panel);
    });
  }
  function ricoInitMainHeaderFit(){
    var main=document.getElementById('ricoLivePlaylist');
    if(!main||main._ricoHeaderFitReady)return;
    main._ricoHeaderFitReady=true;
    if(typeof ResizeObserver==='function'){
      new ResizeObserver(function(){ricoScheduleHeaderFit(main);}).observe(main);
    }else window.addEventListener('resize',function(){
      ricoScheduleHeaderFit(main);
    });
    if(typeof MutationObserver==='function'){
      var observer=new MutationObserver(function(){ricoScheduleHeaderFit(main);});
      ['ricoLivePlaylistTitle','ricoLiveCount','ricoLivePlaylistCreator'].forEach(
        function(id){
          var node=main.querySelector('#'+id);
          if(node)observer.observe(node,{
            childList:true,characterData:true,subtree:true
          });
        }
      );
    }
    ricoScheduleHeaderFit(main);
  }
  ricoInitMainHeaderFit();
  // TEST407: cloned (inactive) playlist panels retain their own drag and
  // resize gestures. A cloned DOM does not inherit JS event listeners.
  function ricoEnablePinnedWindowMovement(shadow){
    if(!shadow)return;
    var panel=shadow.querySelector('#ricoLivePlaylist');
    if(!panel)return;
    function bind(handle,mode){
      if(!handle)return;
      var gesture=null;
      function end(event){
        if(!gesture||event.pointerId!==gesture.id)return;
        gesture=null;
        window.removeEventListener('pointermove',move,true);
        window.removeEventListener('pointerup',end,true);
        window.removeEventListener('pointercancel',end,true);
      }
      function move(event){
        if(!gesture||event.pointerId!==gesture.id)return;
        var dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
        if(mode==='move'){
          panel.style.left=Math.max(0,gesture.left+dx)+'px';
          panel.style.top=Math.max(0,gesture.top+dy)+'px';
        }else if(mode==='width'){
          panel.style.width=Math.max(230,gesture.width+dx)+'px';
        }else{
          panel.style.height=Math.max(110,gesture.height+dy)+'px';
        }
        panel.style.right='auto';
        panel.style.bottom='auto';
        panel.style.transform='none';
        if(mode==='width')ricoScheduleHeaderFit(panel);
        event.preventDefault();
        event.stopPropagation();
      }
      handle.addEventListener('pointerdown',function(event){
        if(event.button!==0)return;
        if(mode==='move'&&event.target&&event.target.closest&&
           event.target.closest('button,input,select,a,label'))return;
        var rect=panel.getBoundingClientRect();
        gesture={id:event.pointerId,x:event.clientX,y:event.clientY,
          left:rect.left,top:rect.top,width:rect.width,height:rect.height};
        window.addEventListener('pointermove',move,true);
        window.addEventListener('pointerup',end,true);
        window.addEventListener('pointercancel',end,true);
        event.preventDefault();
        event.stopPropagation();
      });
    }
    bind(shadow.querySelector('#ricoLivePlaylistHeader'),'move');
    bind(shadow.querySelector('#ricoLiveWidthGrip'),'width');
    bind(shadow.querySelector('#ricoLiveResizeGrip'),'height');
  }
  // TEST433: snapshot the clicked window, independently of audio authority.
  function ricoOpenD81(name,entries,tracks,allowDefault,creator,sourcePanel){
    if(!window.RicoD81)return;
    var archives=new Map();
    var items=(entries||[]).map(function(entry,i){
      var track=tracks&&tracks[i]||null;
      var ref=entry&&entry._hvscRef||(track&&validRemixRef(track)?track:null);
      return {name:entry&&(entry.name||entry.title)||track&&(track.title||track.name)||'',file:entry&&entry.file||track&&track.file||'',ref:ref?remixCanonicalRef(ref):null,bytes:entry&&entry.localBytes instanceof Uint8Array?entry.localBytes:null,base64:track&&track.sidBase64||null};
    });
    async function read(item,signal){
      if(item.bytes)return item.bytes;
      if(item.base64&&browseSidDecode)return browseSidDecode(item.base64);
      var ref=item.ref;
      if(ref&&validRemixRef(ref)){
        if(ref.sidId){var asset=await fetch(communityWriteApi+'/sid-assets/'+ref.sidId,{signal:signal});if(!asset.ok)throw Error('SID asset');return new Uint8Array(await asset.arrayBuffer());}
        if(!archives.has(ref.pack)){
          archives.set(ref.pack,fetch(hvscArchiveUrl(ref.pack),{signal:signal}).then(function(response){if(!response.ok)throw Error('ZIP unavailable');return response.arrayBuffer();}).then(function(data){return JSZip.loadAsync(data);}));
        }
        var zip=await archives.get(ref.pack),file=zip.file(ref.file);if(!file)throw Error('Missing SID');return file.async('uint8array');
      }
      if(allowDefault&&item.file&&!item.file.includes('..')&&/\.sid$/i.test(item.file)){
        var response=await fetch('sids/'+item.file,{signal:signal});if(!response.ok)throw Error('SID unavailable');return new Uint8Array(await response.arrayBuffer());
      }
      throw Error('Original SID unavailable');
    }
    async function duration(item,sub){
      var ref=item.ref;if(!ref||ref.sidId)return null;
      var musician=/^library\/packs\/musicians\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)\.zip$/.exec(ref.pack);
      var demo=/^library\/packs\/demos\/([A-Za-z0-9_-]+)\.zip$/.exec(ref.pack);
      if(!musician&&!demo)return null;
      var source={shard:'library/songlengths/'+(musician?'musicians-'+musician[1]:'demos-'+demo[1])+'.json',relative:musician?musician[2]+'/'+ref.file:ref.file,sub:sub};
      var times=await loadSonglengthShard(source.shard),values=times&&times[source.relative];
      return Array.isArray(values)&&Number.isInteger(values[sub])&&values[sub]>0?values[sub]:null;
    }
    window.RicoD81.open({name:name,creator:creator||'Unknown curator',items:items,read:read,duration:duration,sourceRect:sourcePanel?sourcePanel.getBoundingClientRect():null});
  }
  function ricoD81Preview(preview,sourcePanel){
    if(!preview)return;
    ricoOpenD81(preview.data.name||preview.item.title,preview.entries,preview.data.tracks,false,preview.data.createdBy||preview.item.createdBy||'Unknown curator',sourcePanel);
  }
  function ricoBindPinnedSongClicks(shadow,source){
    if(!shadow||!source||typeof source.playFrom!=='function')return;
    var d81=shadow.querySelector('#ricoLiveCreateD81');
    if(d81){d81.disabled=false;d81.addEventListener('click',function(event){
      event.stopPropagation();var tracks=source.data&&source.data.tracks||[];
      ricoOpenD81(source.data&&source.data.name||'PLAYLIST',tracks,tracks,false,source.data&&source.data.createdBy||((shadow.querySelector('#ricoLivePlaylistCreator')||{}).textContent||'').replace(/^Playlist by\s+/i,'')||'Unknown curator',d81.closest('#ricoLivePlaylist'));
    });}
    var rows=shadow.querySelector('#ricoLivePlaylistItems');
    if(!rows)return;
    // TEST431: an inactive A or B is still a functional non-playing SID
    // browser. Its cloned <select> and + cells need fresh listeners.
    var target=shadow.querySelector('#ricoRemixTarget');
    var status=shadow.querySelector('#ricoLiveStatus');
    var count=shadow.querySelector('#ricoRemixCount');
    ricoBindInactiveDestination(target,status,count);
    rows.addEventListener('click',function(event){
      var add=event.target&&event.target.closest&&
        event.target.closest('button.rico-live-add');
      if(!add)return;
      event.preventDefault();event.stopPropagation();
      if(ricoInactiveWindowSource!==source||
         ricoSecondaryPromotion||ricoPinnedReturnPromotion)return;
      var clicked=add.closest('.rico-live-edit-row');
      var selected=Array.prototype.slice.call(
        rows.querySelectorAll('input.rico-live-batch-check:checked'));
      var picked=selected.length?selected.map(function(box){
        var row=box.closest('.rico-live-edit-row');
        var song=row&&row.querySelector('button.rico-live-row[data-sid-index]');
        return song?Number(song.dataset.sidIndex):-1;
      }):[clicked&&clicked.querySelector('button.rico-live-row[data-sid-index]')?
        Number(clicked.querySelector('button.rico-live-row').dataset.sidIndex):-1];
      picked=picked.filter(function(i){return Number.isInteger(i)&&i>=0;});
      (async function(){
        for(var i=picked.length-1;i>=0;i--){
          var at=picked[i],ref=source.data&&source.data.tracks&&source.data.tracks[at];
          if(!ref)continue;
          var entry={name:ref.title||ref.name||ref.file,
            author:ref.author||ref.artist||''};
          await ricoAddInactiveReference(ref,entry,function(msg){
            if(status)status.textContent=msg;
          });
        }
        if(target)ricoRefreshInactiveDestinations(target);
        if(count)count.textContent=$('#ricoRemixCount').text();
      })().catch(function(error){
        if(status)status.textContent='ADD + TO: '+error.message;
      });
    },true);
    rows.addEventListener('change',function(event){
      var el=event.target;
      if(!el||!el.matches('input.rico-live-batch-check'))return;
      var n=rows.querySelectorAll('input.rico-live-batch-check:checked').length;
      var sidCount=shadow.querySelector('#ricoLiveCount');
      if(sidCount&&source.data&&source.data.tracks)
        sidCount.textContent='('+source.data.tracks.length+
          (n?' · '+n+' CHECKED':'')+')';
    });
    rows.addEventListener('click',function(event){
      var target=event.target;
      var row=target&&target.closest&&target.closest('button.rico-live-row');
      if(!row||ricoInactiveWindowSource!==source||
         ricoPinnedReturnPromotion||ricoSecondaryPromotion||
         ricoPinnedSongSwitchPending)return;
      var index=Number(row.getAttribute('data-sid-index'));
      if(!Number.isInteger(index)||index<0||
         !source.data||!source.data.tracks||
         index>=source.data.tracks.length)return;
      // This click is explicit playback intent; no audio or list changes
      // happen just by focusing the inactive playlist.
      event.preventDefault();event.stopPropagation();
      ricoPinnedSongSwitchPending=true;
      Promise.resolve().then(function(){
        return source.playFrom(index,false,true);
      }).catch(function(error){
        console.warn('Pinned playlist switch unavailable',error);
      }).finally(function(){ricoPinnedSongSwitchPending=false;});
    },true);
  }
  function removePlayingWindow(){
    ++ricoSecondaryPaintId;
    if(ricoSecondaryPreview&&ricoSecondaryPreview.dispose)
      ricoSecondaryPreview.dispose();
    ricoSecondaryPreview=null;
    if(ricoSecondaryHost){ricoSecondaryHost.remove();ricoSecondaryHost=null;}
    if(ricoPinnedFirstHost){ricoPinnedFirstHost.remove();ricoPinnedFirstHost=null;}
    if(ricoPinnedReturnPromotion){
      ricoPinnedReturnPromotion.replacementHost.remove();
      ricoPinnedReturnPromotion=null;
    }
    ricoSecondaryPromotion=null;
    ricoInactiveWindowSource=null;
    var primary=document.getElementById('ricoLivePlaylist');
    if(primary&&ricoPrimaryOriginalStyle!==null)
      primary.setAttribute('style',ricoPrimaryOriginalStyle);
    ricoPrimaryOriginalStyle=null;
  }
  // TEST403: switch audio authority from window 1 to window 2 without
  // closing window 1. Its DOM is retained as a visible, inactive view.
  // The original live DOM and all audio-bound controls move to window 2.
  function beginSecondaryPlaylistPromotion(){
    if(!ricoSecondaryHost||ricoSecondaryPromotion)return false;
    var primary=document.getElementById('ricoLivePlaylist');
    var secondary=ricoSecondaryHost.shadowRoot&&
      ricoSecondaryHost.shadowRoot.querySelector('#ricoLivePlaylist');
    if(!primary||!secondary)return false;
    var left=primary.getBoundingClientRect();
    var right=secondary.getBoundingClientRect();
    if(!left.width||!right.width)return false;
    var oldStyle=primary.getAttribute('style')||'';
    var pinned=document.createElement('div');
    pinned.id='ricoPinnedFirstPlaylistWindow';
    pinned.style.cssText='position:fixed;inset:0;z-index:196;pointer-events:none;';
    var shadow=pinned.attachShadow({mode:'open'});
    var css=document.createElement('link');
    css.rel='stylesheet';
    css.href='css/style.css?v=test448-matched-font';
    shadow.appendChild(css);
    // Copy the first playlist BEFORE playback changes its contents. Do not
    // duplicate event handlers: only the RIGHT window controls the player.
    var first=ricoClonePinnedPanel(primary);
    first.style.cssText+=';position:fixed;display:flex;left:'+left.left+
      'px;right:auto;top:'+left.top+'px;bottom:auto;width:'+left.width+
      'px;height:'+left.height+'px;transform:none;pointer-events:auto;';
    first.querySelectorAll('.rico-live-current,.rico-live-next').forEach(
      function(marker){marker.remove();}
    );
    first.querySelectorAll('.rico-live-active,.rico-live-edit-active').forEach(
      function(row){row.classList.remove('rico-live-active','rico-live-edit-active');}
    );
    var close=first.querySelector('#ricoLiveClose');
    if(close)close.addEventListener('click',function(event){
      event.preventDefault();event.stopPropagation();
      pinned.remove();
      if(ricoPinnedFirstHost===pinned)ricoPinnedFirstHost=null;
    });
    shadow.appendChild(first);
    ricoScheduleHeaderFit(first);
    ricoEnablePinnedWindowMovement(shadow);
    // TEST405: cloned control titles must not render native white tooltips.
    if(window.ricoPrepareShadowHints)window.ricoPrepareShadowHints(shadow);
    if(window.ricoDismissTransientHints)window.ricoDismissTransientHints();
    document.body.appendChild(pinned);
    if(ricoPinnedFirstHost&&ricoPinnedFirstHost!==pinned)
      ricoPinnedFirstHost.remove();
    ricoPinnedFirstHost=pinned;
    ricoSecondaryPromotion={primary:primary,pinned:pinned,
      oldStyle:oldStyle,firstSource:ricoCurrentWindowSource};
    // Move the real player UI behind the still-visible right-hand preview.
    // This avoids either window disappearing during the existing audio fade.
    primary.style.display='flex';
    primary.style.left=right.left+'px';
    primary.style.right='auto';
    primary.style.top=right.top+'px';
    primary.style.bottom='auto';
    primary.style.width=right.width+'px';
    primary.style.height=right.height+'px';
    primary.style.transform='none';
    primary.style.visibility='hidden';
    return true;
  }
  function finishSecondaryPlaylistPromotion(success){
    var transfer=ricoSecondaryPromotion;
    if(!transfer)return;
    ricoSecondaryPromotion=null;
    var primary=transfer.primary;
    if(success){
      // The newly playing list is already rendered in the ORIGINAL DOM.
      // Remove only the preview overlay; keep window 1 pinned on the left.
      ++ricoSecondaryPaintId;
      if(ricoSecondaryPreview&&ricoSecondaryPreview.dispose)
        ricoSecondaryPreview.dispose();
      ricoSecondaryPreview=null;
      if(ricoSecondaryHost){ricoSecondaryHost.remove();ricoSecondaryHost=null;}
      primary.style.visibility='visible';
      // TEST406: the pinned A is a selectable playlist, not a dead picture.
      ricoInactiveWindowSource=transfer.firstSource;
      ricoBindPinnedSongClicks(transfer.pinned.shadowRoot,
        ricoInactiveWindowSource);
      ricoPrimaryBrowseKey='playing:'+loadedPlaylistTitle;
    }else{
      // A failed or superseded load must not strand an invisible window.
      primary.setAttribute('style',transfer.oldStyle);
      if(transfer.pinned===ricoPinnedFirstHost){
        ricoPinnedFirstHost.remove();ricoPinnedFirstHost=null;
      }
    }
  }
  // TEST406: when a song in pinned A is selected, move the REAL player UI
  // back to A and pin the previously active B at its existing coordinates.
  // Keep both views visible throughout the unchanged audio handoff.
  function beginPinnedPlaylistPromotion(){
    if(!ricoPinnedFirstHost||ricoPinnedReturnPromotion||
       !ricoInactiveWindowSource||!ricoCurrentWindowSource)return false;
    var primary=document.getElementById('ricoLivePlaylist');
    var inactive=ricoPinnedFirstHost.shadowRoot&&
      ricoPinnedFirstHost.shadowRoot.querySelector('#ricoLivePlaylist');
    if(!primary||!inactive)return false;
    var target=inactive.getBoundingClientRect();
    var current=primary.getBoundingClientRect();
    if(!target.width||!current.width)return false;
    var previousStyle=primary.getAttribute('style')||'';
    var nextPinned=document.createElement('div');
    nextPinned.id='ricoPinnedOtherPlaylistWindow';
    nextPinned.style.cssText='position:fixed;inset:0;z-index:197;pointer-events:none;';
    var shadow=nextPinned.attachShadow({mode:'open'});
    var css=document.createElement('link');
    css.rel='stylesheet';
    css.href='css/style.css?v=test448-matched-font';
    shadow.appendChild(css);
    var copy=ricoClonePinnedPanel(primary);
    copy.style.cssText+=';position:fixed;display:flex;left:'+current.left+
      'px;right:auto;top:'+current.top+'px;bottom:auto;width:'+
      current.width+'px;height:'+current.height+
      'px;transform:none;pointer-events:auto;';
    copy.querySelectorAll('.rico-live-current,.rico-live-next')
      .forEach(function(marker){marker.remove();});
    copy.querySelectorAll('.rico-live-active,.rico-live-edit-active')
      .forEach(function(row){
        row.classList.remove('rico-live-active','rico-live-edit-active');
      });
    var close=copy.querySelector('#ricoLiveClose');
    if(close)close.addEventListener('click',function(event){
      event.preventDefault();event.stopPropagation();
      nextPinned.remove();
      if(ricoPinnedFirstHost===nextPinned)ricoPinnedFirstHost=null;
      if(ricoPinnedFirstHost===null)ricoInactiveWindowSource=null;
    });
    shadow.appendChild(copy);
    ricoScheduleHeaderFit(copy);
    ricoEnablePinnedWindowMovement(shadow);
    if(window.ricoPrepareShadowHints)window.ricoPrepareShadowHints(shadow);
    if(window.ricoDismissTransientHints)window.ricoDismissTransientHints();
    document.body.appendChild(nextPinned);
    ricoPinnedReturnPromotion={
      primary:primary,oldPinned:ricoPinnedFirstHost,
      replacementHost:nextPinned,oldStyle:previousStyle,
      previousSource:ricoCurrentWindowSource
    };
    primary.style.display='flex';
    primary.style.left=target.left+'px';
    primary.style.right='auto';
    primary.style.top=target.top+'px';
    primary.style.bottom='auto';
    primary.style.width=target.width+'px';
    primary.style.height=target.height+'px';
    primary.style.transform='none';
    primary.style.visibility='hidden';
    return true;
  }
  function finishPinnedPlaylistPromotion(success){
    var transfer=ricoPinnedReturnPromotion;
    if(!transfer)return;
    ricoPinnedReturnPromotion=null;
    if(!success){
      transfer.primary.setAttribute('style',transfer.oldStyle);
      transfer.replacementHost.remove();
      return;
    }
    // Original UI is now A; B becomes the selectable inactive window.
    transfer.oldPinned.remove();
    ricoPinnedFirstHost=transfer.replacementHost;
    ricoInactiveWindowSource=transfer.previousSource;
    ricoBindPinnedSongClicks(transfer.replacementHost.shadowRoot,
      ricoInactiveWindowSource);
    transfer.primary.style.visibility='visible';
    ricoPrimaryBrowseKey='playing:'+loadedPlaylistTitle;
  }
  // TEST402: fully rendered *second* playlist uses the SAME SID decoder and
  // row/control classes as the first. Its own preview, selection, and scroll
  // never replace the playing playlist nor call the SID engine on name click.
  function showSecondaryBrowseWindow(data,item,playFrom){
    var primary=document.getElementById('ricoLivePlaylist');
    if(!primary)return false;
    var rect=primary.getBoundingClientRect(),gutter=12;
    var width=Math.max(230,Math.round(rect.width||510));
    var height=Math.max(110,Math.round(rect.height||520));
    var top=Math.max(8,Math.round(rect.top||20));
    var left=Math.max(8,Math.round((window.innerWidth-(2*width+gutter))/2));
    if(ricoPrimaryOriginalStyle===null)
      ricoPrimaryOriginalStyle=primary.getAttribute('style')||'';
    if(ricoSecondaryPreview&&ricoSecondaryPreview.dispose)
      ricoSecondaryPreview.dispose();
    ricoSecondaryPreview=null;
    if(ricoSecondaryHost){ricoSecondaryHost.remove();ricoSecondaryHost=null;}
    ++ricoSecondaryPaintId;
    var host=document.createElement('div');
    host.id='ricoSecondaryPlaylistWindow';
    host.style.cssText='position:fixed;inset:0;z-index:197;pointer-events:none;';
    var shadow=host.attachShadow({mode:'open'});
    var css=document.createElement('link');
    css.rel='stylesheet';css.href='css/style.css?v=test448-matched-font';
    shadow.appendChild(css);
    // Copy the original header, bar, status, grips and all stylistic classes.
    // Never duplicate hundreds of SID rows or original event bindings.
    var secondary=primary.cloneNode(false);
    Array.prototype.forEach.call(primary.children,function(child){
      secondary.appendChild(child.cloneNode(child.id!=='ricoLivePlaylistItems'));
    });
    var items=secondary.querySelector('#ricoLivePlaylistItems');
    var title=secondary.querySelector('#ricoLivePlaylistTitle');
    var count=secondary.querySelector('#ricoLiveCount');
    var creator=secondary.querySelector('#ricoLivePlaylistCreator');
    var status=secondary.querySelector('#ricoLiveStatus');
    var save=secondary.querySelector('#ricoLiveSave');
    var share=secondary.querySelector('#ricoLiveShare');
    var remixBar=secondary.querySelector('#ricoRemixBar');
    var target=secondary.querySelector('#ricoRemixTarget');
    var remixCount=secondary.querySelector('#ricoRemixCount');
    var timer=secondary.querySelector('#ricoLiveTimer');
    var random=secondary.querySelector('#ricoRandomSid');
    var close=secondary.querySelector('#ricoLiveClose');
    var playlistId=item.remoteId||item.id||'';
    var selected=new Set();
    var paintId=++ricoSecondaryPaintId;
    if(title)title.textContent=data.name||item.title||'PLAYLIST';
    if(creator)creator.textContent='Playlist by '+
      (data.createdBy||item.createdBy||'Unknown curator');
    if(status)status.textContent='BROWSE · CLICK SONG TO PLAY';
    if(items){items.textContent='';items.scrollTop=0;}
    if(save)save.style.display='none'; // Same as the original silent browse.
    if(share){
      share.style.display=playlistId?'inline-block':'none';
      share.addEventListener('click',function(event){
        event.stopPropagation();
        if(playlistId)void copyPlaylistShareLink(playlistId);
      });
    }
    if(close)close.addEventListener('click',function(event){
      event.stopPropagation();removePlayingWindow();
    });
    if(remixBar)remixBar.style.display='flex';
    var create=secondary.querySelector('#ricoRemixToggle');
    if(create)create.addEventListener('click',function(event){
      event.stopPropagation();
      $('#ricoRemixToggle').trigger('click');
    });
    if(target){
      // TEST431: do not clone a stale/disabled dropdown from A. Create a live,
      // independently editable destination selector INSIDE the B shadow DOM.
      ricoBindInactiveDestination(target,status,remixCount);
    }
    if(remixCount)remixCount.textContent=$('#ricoRemixCount').text();
    if(timer){
      timer.value=$('#ricoLiveTimer').val()||'03:00';
      timer.addEventListener('focus',function(){countdownEditOriginal=timer.value;});
      timer.addEventListener('blur',function(){
        // A manual TIMER edit is applied to the shared audio player only
        // after the visitor explicitly changes the timer.
        if(timer.value===countdownEditOriginal)return;
        var seconds=parseAutoTime(timer.value);
        if(seconds===null){timer.value=$('#ricoLiveTimer').val();return;}
        updateAutoTime(seconds);rememberManualSongTimer();
        $('#ricoLiveTimer').val(timer.value);
      });
      timer.addEventListener('keydown',function(event){event.stopPropagation();});
    }
    if(random)random.addEventListener('click',function(event){
      event.stopPropagation();$('#ricoRandomSid').trigger('click');
      random.setAttribute('aria-pressed',$('#ricoRandomSid').attr('aria-pressed'));
    });
    secondary.style.cssText+=';position:fixed;display:flex;left:'+
      (left+width+gutter)+'px;right:auto;top:'+top+
      'px;bottom:auto;width:'+width+'px;height:'+height+
      'px;transform:none;pointer-events:auto;';
    shadow.appendChild(secondary);
    if(window.ricoPrepareShadowHints)window.ricoPrepareShadowHints(shadow);
    if(window.ricoDismissTransientHints)window.ricoDismissTransientHints();
    document.body.appendChild(host);
    ricoScheduleHeaderFit(secondary);
    ricoSecondaryHost=host;
    primary.style.display='flex';
    primary.style.left=left+'px';primary.style.right='auto';
    primary.style.top=top+'px';primary.style.bottom='auto';
    primary.style.width=width+'px';primary.style.height=height+'px';
    primary.style.transform='none';

    // Same progressive HVSC/NO HVSC/embedded SID parser as the first window.
    // No loadStoredPlaylist(), loadSIDData() or playSong() is called here.
    var mount={
      holder:items,
      isActive:function(){return paintId===ricoSecondaryPaintId&&host.isConnected;},
      onResolved:function(index,entry){
        var row=items&&items.querySelector('.rico-live-row[data-sid-index="'+index+'"]');
        if(!row)return;
        var label=entry.name||entry.file||'SID';
        var artist=formatArtistCredit(entry.author||'Unknown artist');
        var titleNode=row.querySelector('.rico-live-title');
        if(titleNode)titleNode.textContent=label+' — '+artist;
        row.setAttribute('aria-label',label+' — '+artist);
        var holder=row.parentElement;
        // An approved KARAOKE reference may only become recognizable after
        // reading the real SID header. Add its MIC without moving the rows.
        if(holder&&!holder.querySelector('.rico-live-karaoke-slot')&&
           karaokeAvailableFor(entry))installMic(holder,index,entry);
      }
    };
    var preview=createCommunityBrowse(data,item,playFrom,mount);
    ricoSecondaryPreview=preview;
    var d81=secondary.querySelector('#ricoLiveCreateD81');
    if(d81){d81.disabled=false;d81.addEventListener('click',function(event){event.stopPropagation();ricoD81Preview(preview,d81.closest('#ricoLivePlaylist'));});}
    function updateCount(){
      if(count)count.textContent='('+preview.entries.length+
        (selected.size?' · '+selected.size+' CHECKED':'')+')';
    }
    function message(value){if(status)status.textContent=value;}
    function installMic(wrap,index,entry){
      var slot=document.createElement('span');slot.className='rico-live-karaoke-slot';
      var mic=document.createElement('button');mic.type='button';
      mic.className='rico-live-karaoke';
      mic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+
        '<path d="M15.2 3.7a4.2 4.2 0 0 1 5.1 6.6l-2.5 2.5-6.1-6.1z"></path>'+
        '<path d="m11.7 6.7-2 2 5.8 5.8 2.3-1.7M10.2 8.9 4.5 18.2l1.7 1.7 9.2-5.7M3.5 20.6l2.1-2.1"></path>'+
        '<path d="m14 5 3.6 3.6M12.6 6.5l3.6 3.6"></path></svg>';
      bindThemedPlaylistHint($(mic),'Open experimental KARAOKE view for this SID');
      mic.addEventListener('click',function(event){
        event.stopPropagation();playFrom(index,true);
      });
      slot.appendChild(mic);
      wrap.insertBefore(slot,wrap.querySelector('.rico-live-song-share-slot'));
    }
    async function addOne(index){
      if(!mount.isActive())return;
      var added=await ricoAddInactiveReference(preview.data.tracks[index],
        preview.entries[index],message);
      if(added){
        if(remixCount)remixCount.textContent=$('#ricoRemixCount').text();
        if(target)ricoRefreshInactiveDestinations(target);
      }
    }
    function move(index,step){
      var to=Math.max(0,Math.min(preview.entries.length-1,index+step));
      if(to===index)return;
      insertAt(preview.entries,index,to);
      insertAt(preview.data.tracks,index,to);
      selected.clear();draw();
    }
    function remove(index){
      preview.entries.splice(index,1);preview.data.tracks.splice(index,1);
      selected.clear();draw();
    }
    function addButton(wrap,kind,label,hint,action,disabled){
      var b=document.createElement('button');b.type='button';
      b.className=kind;b.textContent=label;
      b.disabled=!!disabled;
      bindThemedPlaylistHint($(b),hint);
      b.addEventListener('click',function(event){
        event.stopPropagation();hideReorderHint();action();
      });
      wrap.appendChild(b);return b;
    }
    function draw(){
      if(!items||!mount.isActive())return;
      var scroll=items.scrollTop;
      items.textContent='';
      updateCount();
      var at=0,chunkId=++ricoSecondaryPaintId;
      paintId=chunkId;
      function paint(){
        if(!mount.isActive())return;
        // TEST409: render the non-playing window in audio-safe batches.
        var stop=Math.min(at+(player.isPlaying?8:16),preview.entries.length);
        for(;at<stop;at++){
          (function(index){
            var entry=preview.entries[index]||{};
            var title=entry.name||entry.file||'SID';
            var artist=formatArtistCredit(entry.author||'Unknown artist');
            var wrap=document.createElement('div');
            wrap.className='rico-live-edit-row';
            if(selected.has(entry))wrap.classList.add('rico-live-batch-checked');
            var song=document.createElement('button');song.type='button';
            song.className='rico-live-row';song.setAttribute('data-sid-index',String(index));
            song.setAttribute('aria-label',title+' — '+artist);
            var num=document.createElement('span');num.className='rico-live-number';
            num.textContent=String(index+1);
            var text=document.createElement('span');text.className='rico-live-title';
            text.textContent=title+' — '+artist;
            song.appendChild(num);song.appendChild(text);
            song.addEventListener('click',function(){playFrom(index,false);});
            wrap.appendChild(song);
            if(karaokeAvailableFor(entry))installMic(wrap,index,entry);
            if(playlistId){
              var shareSlot=document.createElement('span');
              shareSlot.className='rico-live-song-share-slot';
              var sh=document.createElement('button');sh.type='button';
              sh.className='rico-live-song-share';sh.textContent='S';
              sh.setAttribute('aria-label','Share playlist starting at '+title);
              bindThemedPlaylistHint($(sh),'Copy link starting at SID '+(index+1));
              sh.addEventListener('click',function(event){
                event.stopPropagation();
                void copyPlaylistShareLink(playlistId,
                  Number.isInteger(entry._browseOriginalIndex)?
                    entry._browseOriginalIndex:index,sh,karaokeAvailableFor(entry));
              });
              shareSlot.appendChild(sh);wrap.appendChild(shareSlot);
            }
            var checkLabel=document.createElement('label');
            checkLabel.className='rico-live-batch-toggle';
            checkLabel.setAttribute('aria-label','Select '+title+' for batch actions');
            var check=document.createElement('input');check.type='checkbox';
            check.className='rico-live-batch-check';
            check.checked=selected.has(entry);
            check.addEventListener('click',function(event){event.stopPropagation();});
            check.addEventListener('change',function(event){
              event.stopPropagation();
              if(check.checked)selected.add(entry);else selected.delete(entry);
              wrap.classList.toggle('rico-live-batch-checked',check.checked);
              updateCount();
            });
            checkLabel.appendChild(check);wrap.appendChild(checkLabel);
            addButton(wrap,'rico-live-add','+','Add to selected REMIX PLAYLIST',function(){
              var chosen=selected.size?
                preview.entries.map(function(e,i){return selected.has(e)?i:-1;})
                  .filter(function(i){return i>=0;}):[index];
              chosen.forEach(function(i){void addOne(i);});
            },false);
            var up=document.createElement('button');up.type='button';up.className='rico-live-move';
            up.textContent='↑';up.disabled=index===0;
            bindReorderArrows($(up),-1,function(step){
              var indices=selected.size?
                preview.entries.map(function(e,i){return selected.has(e)?i:-1;})
                  .filter(function(i){return i>=0;}):[index];
              indices.forEach(function(i){move(i,step);});
            });wrap.appendChild(up);
            var down=document.createElement('button');down.type='button';down.className='rico-live-move';
            down.textContent='↓';down.disabled=index===preview.entries.length-1;
            bindReorderArrows($(down),1,function(step){move(index,step);});
            wrap.appendChild(down);
            addButton(wrap,'rico-live-remove','×','Remove song temporarily',function(){
              if(selected.size){
                var keep=preview.entries.filter(function(e){return !selected.has(e);});
                preview.data.tracks=preview.data.tracks.filter(function(t,i){
                  return !selected.has(preview.entries[i]);
                });
                preview.entries=keep;selected.clear();draw();
              }else remove(index);
            },false);
            items.appendChild(wrap);
          })(at);
        }
        if(at<preview.entries.length)setTimeout(paint,player.isPlaying?100:45);
        else{
          items.scrollTop=scroll;
          preview.hydrateVisible();
        }
      }
      paint();
    }
    if(items)items.addEventListener('scroll',preview._onScroll,{passive:true});
    // Drag and resize the SECOND window independently from the original.
    var header=secondary.querySelector('#ricoLivePlaylistHeader');
    var grip=secondary.querySelector('#ricoLiveResizeGrip');
    var widthGrip=secondary.querySelector('#ricoLiveWidthGrip');
    function dragHandle(handle,axis){
      if(!handle)return;
      var movement=null;
      handle.addEventListener('pointerdown',function(event){
        if(event.button!==0||event.target.closest('button,input,select'))return;
        var r=secondary.getBoundingClientRect();
        movement={x:event.clientX,y:event.clientY,left:r.left,top:r.top,
          width:r.width,height:r.height,id:event.pointerId};
        if(handle.setPointerCapture)handle.setPointerCapture(event.pointerId);
        event.preventDefault();event.stopPropagation();
      });
      handle.addEventListener('pointermove',function(event){
        if(!movement)return;
        var dx=event.clientX-movement.x,dy=event.clientY-movement.y;
        if(axis==='move'){
          secondary.style.left=Math.max(0,movement.left+dx)+'px';
          secondary.style.top=Math.max(0,movement.top+dy)+'px';
        }else if(axis==='width'){
          secondary.style.width=Math.max(230,movement.width+dx)+'px';
          ricoScheduleHeaderFit(secondary);
        }else secondary.style.height=Math.max(110,movement.height+dy)+'px';
        event.stopPropagation();
      });
      ['pointerup','pointercancel'].forEach(function(name){
        handle.addEventListener(name,function(){movement=null;});
      });
    }
    dragHandle(header,'move');dragHandle(widthGrip,'width');dragHandle(grip,'height');
    draw();
    return true;
  }

  function createCommunityBrowse(data,item,playFrom,mount){
    // Use the SAME SID header reader as regular PLAY so author/title metadata
    // resolves accurately, even while the current SID continues sounding.
    // Decode only visible tracks and never run mass prefetch on slow Windows XP.
    var stream=null;
    if(data.version===2&&typeof JSZip!=='undefined'&&
       data.tracks.every(validRemixRef)&&typeof browseReferenceStreamFactory==='function'){
      stream=browseReferenceStreamFactory(data.tracks,false);
    }
    var entries=stream?stream.slots:data.tracks.map(function(track,index){
      var ref=track&&track.pack&&track.file?remixCanonicalRef(track):null;
      var filename=track&&track.file||'SID';
      var title=(track&&track.title)||(track&&track.name)||
        filename.replace(/\.sid$/i,'').replace(/_/g,' ');
      var entry={id:'community-browse-'+index,name:title,
        author:track&&(track.author||track.artist)||'Unknown artist',
        file:filename,_hvscRef:ref};
      if(ref)normalizeUctumiListDisplay(entry,ref);
      return entry;
    });
    entries.forEach(function(entry,index){entry._browseOriginalIndex=index;});
    var preview={data:data,item:item,playFrom:playFrom,entries:entries,
      selected:new Set(),stream:stream,_disposed:false};
    var pending=[],enqueued=new Set(),loading=false,retryTimer=null;
    function current(){return !preview._disposed &&
      (mount?mount.isActive():communityBrowsePreview===preview);}
    function browseHolder(){return mount?mount.holder:
      document.getElementById('ricoLivePlaylistItems');}
    function refreshResolvedRow(entry){
      if(!current())return;
      var index=preview.entries.indexOf(entry);
      if(index<0)return;
      var holder=browseHolder();
      var row=holder&&holder.querySelector('.rico-live-row[data-sid-index="'+index+'"]');
      if(!row)return;
      var name=entry.name||entry.file||'SID';
      var artist=formatArtistCredit(entry.author||'Unknown artist');
      var title=row.querySelector('.rico-live-title');
      if(title)title.textContent=name+' — '+artist;
      var song=row.querySelector('.rico-live-song');
      if(song)song.textContent=name;
      var composer=row.querySelector('.rico-live-composer');
      if(composer)composer.textContent=artist;
      row.setAttribute('aria-label',name+' — '+artist);
      if(mount&&mount.onResolved)mount.onResolved(index,entry);
    }
    function pump(){
      // TEST409: a metadata ZIP inflate must never compete with the
      // newly started SID or the five-second audio handoff.
      if(loading||!pending.length||!current())return;
      if(ricoAudioNeedsHeadroom()){
        if(retryTimer===null)retryTimer=setTimeout(function(){
          retryTimer=null;pump();
        },300);
        return;
      }
      loading=true;
      var entry=pending.shift();
      var task;
      if(stream)task=stream.loadSlot(entry);
      else{
        var ref=data.tracks[preview.entries.indexOf(entry)];
        task=Promise.resolve().then(function(){
          if(!ref||typeof ref.sidBase64!=='string')return;
          if(typeof browseSidDecode!=='function')return;
          var bytes=browseSidDecode(ref.sidBase64);
          var parsed=parseSID(bytes,{name:ref.file,size:bytes.length});
          if(parsed)Object.assign(entry,parsed);
        });
      }
      Promise.resolve(task).then(function(){refreshResolvedRow(entry);})
        .catch(function(error){
          console.warn('Browse metadata unavailable for '+entry.file,error);
        }).finally(function(){
          loading=false;
          if(!preview._disposed)setTimeout(pump,player.isPlaying?250:90);
        });
    }
    preview.hydrateVisible=function(){
      if(!current())return;
      var holder=browseHolder();
      if(!holder)return;
      var rowHeight=46;
      var from=Math.max(0,Math.floor(holder.scrollTop/rowHeight)-4);
      var count=Math.min(26,Math.ceil((holder.clientHeight||480)/rowHeight)+12);
      for(var index=from;index<Math.min(preview.entries.length,from+count);index++){
        var entry=preview.entries[index];
        // No need to unzip audio for metadata already read from the index.
        if(entry&&entry._ricoCatalogMetadata)continue;
        if(enqueued.has(entry))continue;
        enqueued.add(entry);pending.push(entry);
      }
      pump();
    };
    preview.dispose=function(){
      preview._disposed=true;
      if(retryTimer!==null){clearTimeout(retryTimer);retryTimer=null;}
      if(stream)stream.cancel();
      var holder=browseHolder();
      if(holder&&preview._onScroll)
        holder.removeEventListener('scroll',preview._onScroll);
      pending.length=0;
    };
    preview._onScroll=function(){preview.hydrateVisible();};
    return preview;
  }
  function clearCommunityBrowse(){
    if(communityBrowsePreview&&communityBrowsePreview.dispose)
      communityBrowsePreview.dispose();
    communityBrowsePreview=null;
    ++communityBrowsePaintToken;
  }
  function browseMoveSong(index,step){
    var b=communityBrowsePreview;
    if(!b||index<0||index>=b.entries.length)return;
    var to=Math.max(0,Math.min(b.entries.length-1,index+step));
    if(index===to)return;
    insertAt(b.entries,index,to);
    insertAt(b.data.tracks,index,to);
    b.selected.clear();
    // Keep the exact original row template; only the order changes.
    renderLivePlaylist();
  }
  function browseRemoveSong(index){
    var b=communityBrowsePreview;
    if(!b||index<0||index>=b.entries.length)return;
    b.entries.splice(index,1);b.data.tracks.splice(index,1);
    b.selected.clear();
    renderLivePlaylist();
  }
  function browseSelectedIndices(){
    var b=communityBrowsePreview;
    if(!b)return [];
    return b.entries.map(function(x,i){return b.selected.has(x)?i:-1;})
      .filter(function(i){return i>=0;});
  }
  async function browseAddToRemix(index){
    var b=communityBrowsePreview;
    if(!b)return;
    var track=b.data.tracks[index],entry=b.entries[index];
    if(!track||!entry||!validRemixRef(track)){
      $('#ricoLiveStatus').text('This SID reference cannot be added from the preview.');return;
    }
    var target=remixDrafts.find(function(d){
      return d.id===preferredRemixDestination||
        (d.remoteEditId&&preferredRemixDestination==='published:'+d.remoteEditId);
    })||null;
    if(!target){
      $('#ricoLiveStatus').text('Select a destination first using ADD + TO.');return;
    }
    if(target.tracks.length>=2000){
      $('#ricoLiveStatus').text('Maximum 2000 SID per remix.');return;
    }
    var ref=Object.assign(remixCanonicalRef(track),
      {title:entry.name,artist:entry.author});
    if(target.tracks.some(function(t){return remixRefKey(t)===remixRefKey(ref);})){
      $('#ricoLiveStatus').text('SID already in '+target.name+'.');return;
    }
    target.tracks.unshift(ref);
    preserveRemixes();renderRemixes();
    $('#ricoLiveStatus').text('Added '+entry.name+' to '+target.name+'.');
  }
  function renderLivePlaylist() {
    var preview=communityBrowsePreview;
    $('#ricoLiveCreateD81').prop('disabled',!preview&&(landingPlaylists||!(player.sidList||[]).length));
    // TEST409: loadCustomIndex(), showLivePlaylist() and the completed
    // playlist handoff can all ask for a redraw of the SAME list at the
    // first audio buffer. Never restart an in-progress chunk painter when
    // it already reflects the same source and SHARE state.
    if(!preview&&ricoDualWindowsVisible()&&xpLivePaintPending&&
       xpLivePaintList===player.sidList&&
       xpLivePaintRevision===largePlaylistStructureRevision&&
       xpLivePaintShareId===activeSharePlaylistId){
      return;
    }
    var showCustomControls=!!preview||customActive;
    var isRanked=!preview&&loadedRankedPlaylist;
    if(preview){
      // Restore ORIGINAL full row renderer; no experimental row markup.
      largePlaylistPainted=null;
    }else{
      var browseHolder=document.getElementById('ricoLivePlaylistItems');
      if(browseHolder&&browseHolder._ricoBrowsePreview){
        largePlaylistPainted=null;largePlaylistStructureRevision++;
        browseHolder._ricoBrowsePreview=null;
      }
    }
    // TEST348: one painter at a time; structural list changes supersede
    // any unfinished chunks rather than appending stale rows.
    // TEST244: update SHARE even when a large playlist uses virtual painting
    // and returns early before the ordinary row renderer.
    var displayedShareId=preview?(preview.item.remoteId||preview.item.id||''):activeSharePlaylistId;
    xpLivePaintShareId=displayedShareId;
    $('#ricoLiveShare').css('display',displayedShareId?'inline-block':'none');
    // Ordinary short lists retain the original complete render behavior.
    // Update only the count on playback changes in a large SID collection.
    // TEST375: when a public list is first loaded, SHARE becomes available
    // after its initial paint. Force one structural pass so even thousand-SID
    // lists receive their new S buttons; later playback keeps fast markers.
    var shareButtonsPainted=!!document.querySelector(
      '#ricoLivePlaylistItems .rico-live-song-share');
    if(!preview&&!activeCsdbRankDisplay&&
       shareButtonsPainted===!!activeSharePlaylistId&&
       paintLargePlaylistMarkers()){
      updateCheckedSidCount();return;
    }
    var xpPaintToken=++xpLivePaintSerial;
    if(xpLivePaintTimer!==null){clearTimeout(xpLivePaintTimer);xpLivePaintTimer=null;}
    xpLivePaintPending=false;xpLivePaintList=null;
    var scrollNode=document.getElementById('ricoLivePlaylistItems');
    var previousScroll=preview?0:(scrollNode?scrollNode.scrollTop:0);
    var holder = $('#ricoLivePlaylistItems').empty();
    largePlaylistPainted=null;
    ensureLivePlaylistCredits();
    var list = preview?preview.entries:(player.sidList || []);
    if(selectedLiveIndex!==null && selectedLiveIndex>=list.length)selectedLiveIndex=null;
    $('#ricoRemixBar').css('display',((!landingPlaylists||preview)&&list.length)?'flex':'none');
    if(preview){
      $('#ricoLiveCount').text('('+list.length+')');
      $('#ricoLiveStatus').text('BROWSE · CLICK SONG TO PLAY');
    }else updateCheckedSidCount();
    // TEST106: SAVE is visible for any editable loaded list, never TOP 100.
    var canSave=!!(!preview&&customActive&&!landingPlaylists&&!isRanked&&list.length&&
      !(activePublicCollection&&activePublicCollection.test432ReadOnly)&&
      !(activePublicPlaylist&&activePublicPlaylist.test432ReadOnly));
    var pendingDraft=remixDrafts.find(function(d){
      return d.remoteEditId&&Array.isArray(d.baseTracks)&&
        ((activeRemixDraftId&&d.id===activeRemixDraftId)||
          (activePublicPlaylist&&d.remoteEditId===activePublicPlaylist.remoteId)||
          (customActive&&loadedPlaylistTitle===d.name&&loadedPlaylistCreator===d.creator))&&
        remixTrackKeys(d.tracks)!==remixTrackKeys(d.baseTracks);
    });
    var hasChanges=canSave&&(!!pendingDraft||(activePublicCollection?activePublicCollection.dirtyOrder:
      activePublicPlaylist?(activePublicPlaylist.dirtyOrder||
        activePublicPlaylist.tracks.length!==activePublicPlaylist.originalCount):
        (activeLocalOrderDirty||isOldSidCurated())));
    $('#ricoLiveSave').text(pendingDraft||activePublicPlaylist?'REPUBLISH':'SAVE')
      .css('display',canSave?'inline-block':'none')
      .prop('disabled',savingCommunityEdits||remixBusy||!hasChanges)
      .attr('title',activePublicPlaylist||activePublicCollection
        ? 'Save updated public order (beta key required)'
        : isOldSidCurated()
          ? 'Register this HVSC reference playlist as editable in Cloudflare (beta key required)'
          : 'Save current song order locally; publication requires beta key');
    // TEST238: show the actual reSIDfp route of the playing track, not
    // the playlist title. In mixed lists the indicator changes per SID.
    var routeInfo=!landingPlaylists&&customActive&&window.RicoLftMode;
    var rayModeTitle=routeInfo&&window.RicoLftMode.playingRay();
    var lftModeTitle=routeInfo&&!rayModeTitle&&window.RicoLftMode.playingApproved();
    $('#ricoLivePlaylistTitle').text(preview?
      (preview.data.name||preview.item.title||'PLAYLIST'):
      ((landingPlaylists ? "COMMUNITY PLAYLISTS" :
      (customActive ? (loadedPlaylistTitle || 'CUSTOM PLAYLIST') : 'GAMES'))+
      (rayModeTitle?' · RAY MANTA MODE ON':lftModeTitle?' · LFT MODE ON':'')));
    // TEST34: keep the creator/ratings strip visible while a playlist is loaded.
    // Never confuse the playlist creator with each SID's composer.
    var hasLoadedPlaylist = !!preview || (!!loadedPlaylistTitle && customActive);
    var creatorText = preview?
      ('Playlist by '+(preview.data.createdBy||preview.item.createdBy||'Unknown curator')):
      hasLoadedPlaylist
        ? 'Playlist by ' + (loadedPlaylistCreator || 'Unknown curator')
        : (landingPlaylists ? 'Select a playlist' :
          'Playlist by ' + (customActive ? 'You' : 'Original collection'));
    $('#ricoLivePlaylistCreator').text(creatorText);
    $('#ricoLivePlaylistCredits').attr('data-loaded', hasLoadedPlaylist ? 'true' : 'false');
    $('#ricoLivePlaylistCredits').css('display','flex');
    // TEST404: no rating placeholders in the live title/curator line.
    if (landingPlaylists&&!preview) {
      $('<div>').addClass('rico-live-empty').text("Choose a playlist from COMMUNITY PLAYLISTS to start listening.").appendTo(holder);
      return;
    }
    // TEST134: restore the previous presentation for the two DEMO rankings.
    // TOP GROUPS remains on the TEST133 flat layout.
    function isDemoRankDisplay(){
      return !!activeCsdbRankDisplay&&
        (activeCsdbRankDisplay.kind==='demos'||activeCsdbRankDisplay.kind==='onefile');
    }
    function appendCsdbHeading(position){
      var display=activeCsdbRankDisplay,entry=display.items[position],count=display.trackCounts[position]||0;
      var header=$('<div>').addClass('rico-csdb-live-heading');
      $('<strong>').text('#'+(position+1)+'  '+entry.title).appendTo(header);
      if(entry.group)$('<span>').addClass('rico-csdb-live-group').text(entry.group).appendTo(header);
      $('<span>').addClass('rico-csdb-live-status').text(count?count+' SID':'SID PENDING').appendTo(header);
      header.appendTo(holder);
    }
    function appendPendingCsdbRow(position){
      var item=activeCsdbRankDisplay.items[position];
      var row=$('<div>').addClass('rico-live-row rico-csdb-pending-row')
        .attr('role','listitem').attr('aria-label',(position+1)+'. '+item.title+' — SID pending');
      $('<span>').addClass('rico-live-number').text(position+1).appendTo(row);
      $('<span>').addClass('rico-csdb-release').text(item.title).appendTo(row);
      $('<span>').addClass('rico-csdb-song').text('SID PENDING').appendTo(row);
      $('<span>').addClass('rico-csdb-artist').text('—').appendTo(row);
      row.appendTo(holder);
    }
    if (!list.length) {
      if(!preview&&activeCsdbRankDisplay){
        activeCsdbRankDisplay.items.forEach(function(entry,i){
          if(isDemoRankDisplay())appendCsdbHeading(i);
          else appendPendingCsdbRow(i);
        });
      }else{
        $('<div>').addClass('rico-live-empty').text('No SID loaded. Use Choose A SID to add music.').appendTo(holder);
      }
      return;
    }
    // TEST170: reuse TEST134 DEMOS headings only for NO HVSC.
    // Grouping is a view; underlying track and playback indices do not move.
    var artistGroups=preview?null:buildNoHvscArtistGroups(list);
    var artistPositions=artistGroups?new Array(list.length):null;
    var visualRows=artistGroups?[]:list.map(function(item,index){
      return {item:item,index:index};
    });
    var groupedRowsByIndex=artistGroups?new Array(list.length):null;
    if(artistGroups)artistGroups.forEach(function(group,position){
      visualRows.push({heading:group,groupPosition:position});
      group.indices.forEach(function(index,ordinal){
        artistPositions[index]={indices:group.indices,position:ordinal};
        visualRows.push({item:list[index],index:index});
      });
    });
    var nextCsdbRank=0;
    // TEST247: compute once for long lists; scanning 1,376 SID checkboxes
    // for every ↑/↓ button would block Web Audio on the main thread.
    var hasCheckedBatch=preview?browseSelectedIndices().length>0:checkedSidIndices().length>0;
    // Two playlist windows share ScriptProcessor's main thread.
    // Render those lists progressively even on non-XP browsers.
    var xpChunked=xpLongList(list.length)||
      (!!ricoDualWindowsVisible()&&list.length>=30);
    if(xpChunked){
      xpLivePaintPending=true;
      xpLivePaintList=list;
      xpLivePaintRevision=largePlaylistStructureRevision;
    }
    function appendVisualRow(entry) {
      if(entry.heading){
        var heading=$('<div>').addClass('rico-csdb-live-heading');
        $('<strong>').text('#'+(entry.groupPosition+1)+' '+entry.heading.label).appendTo(heading);
        $('<span>').addClass('rico-csdb-live-status')
          .text(entry.heading.indices.length+' SID').appendTo(heading);
        heading.appendTo(holder);
        return;
      }
      var item=entry.item,index=entry.index;

      if(!preview&&activeCsdbRankDisplay){
        var rank=activeCsdbRankDisplay.trackRanks[index];
        while(nextCsdbRank<=rank&&nextCsdbRank<activeCsdbRankDisplay.items.length){
          if(isDemoRankDisplay())appendCsdbHeading(nextCsdbRank);
          else if(!activeCsdbRankDisplay.trackCounts[nextCsdbRank])appendPendingCsdbRow(nextCsdbRank);
          nextCsdbRank++;
        }
      }
      var row = $('<button type="button">').addClass('rico-live-row');
      // Stable lookup for progressive HVSC metadata updates (TEST366).
      row.attr('data-sid-index',index);
      var active = !preview&&index === player.sidListIndex;
      if (active) row.addClass('rico-live-active').attr('aria-current', 'true');
      if(!preview&&index===selectedLiveIndex)row.addClass('rico-live-selected');
      if(!preview&&index===queuedLiveIndex)row.addClass('rico-live-queued');
      var rankIndex=(!preview&&activeCsdbRankDisplay)?activeCsdbRankDisplay.trackRanks[index]:null;
      var csdbEntry=rankIndex!==null?activeCsdbRankDisplay.items[rankIndex]:null;
      $('<span>').addClass('rico-live-number').text(csdbEntry?rankIndex+1:index+1).appendTo(row);
      var songTitle = item.name || item.file || 'SID ' + (index + 1);
      var songArtist = formatArtistCredit(item.author || 'Unknown artist');
      if(csdbEntry&&!isDemoRankDisplay()){
        row.addClass('rico-live-csdb-row');
        $('<span>').addClass('rico-csdb-release').text(csdbEntry.title).appendTo(row);
        $('<span>').addClass('rico-csdb-song').text(songTitle).appendTo(row);
        $('<span>').addClass('rico-csdb-artist').text(songArtist).appendTo(row);
        row.attr('aria-label',(rankIndex+1)+'. '+csdbEntry.title+' — '+songTitle+' — '+songArtist);
      }else if(item.sceneGroup){
        row.addClass('rico-live-group-row');
        // Always preserve the whole credit, nickname first when available.
        var sceneArtist=songArtist;
        if(/^(?:<\?>|unknown(?: artist)?)$/i.test(sceneArtist))sceneArtist='';
        $('<span>').addClass('rico-live-group').text(item.sceneGroup).appendTo(row);
        if(sceneArtist)$('<span>').addClass('rico-live-composer').text(sceneArtist).appendTo(row);
        $('<span>').addClass('rico-live-song').text(songTitle).appendTo(row);
        row.attr('aria-label',(index+1)+'. '+item.sceneGroup+(sceneArtist?' — '+sceneArtist:'')+' — '+songTitle);
      } else {
        $('<span>').addClass('rico-live-title').text(songTitle + ' — ' + songArtist).appendTo(row);
        row.attr('aria-label',songTitle+' — '+songArtist);
      }
      if (active) $('<span>').addClass('rico-live-current').text('▶').appendTo(row);
      if(!preview&&index===queuedLiveIndex)
        $('<span>').addClass('rico-live-next').text('›').appendTo(row);
      row.on('click', function () {
        if(preview)preview.playFrom(index,false);
        else requestSidSwitch(index,'manual');
      });
      if(!landingPlaylists||preview){
        var wrap=$('<div>').addClass('rico-live-edit-row')
          .toggleClass('rico-live-edit-active',active)
          .toggleClass('rico-live-edit-selected',!preview&&index===selectedLiveIndex)
          .toggleClass('rico-live-edit-queued',!preview&&index===queuedLiveIndex);
        if(artistGroups){wrap.attr('data-sid-index',index);groupedRowsByIndex[index]=wrap[0];}
        row.appendTo(wrap);
        // TEST380: independent 26px MIC button beside the existing Share S.
        // It does not trigger the row click, checkbox or batch selection.
        // Keep the PLAY/next markers inside the song cell to its LEFT.
        if(karaokeAvailableFor(item)){
        var karaokeSlot=$('<span>').addClass('rico-live-karaoke-slot');
        // TEST382: handheld vocalist mic, angled, NOT a studio/stand microphone.
        var micIcon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+
          '<path d="M15.2 3.7a4.2 4.2 0 0 1 5.1 6.6l-2.5 2.5-6.1-6.1z"></path>'+
          '<path d="m11.7 6.7-2 2 5.8 5.8 2.3-1.7M10.2 8.9 4.5 18.2l1.7 1.7 9.2-5.7M3.5 20.6l2.1-2.1"></path>'+
          '<path d="m14 5 3.6 3.6M12.6 6.5l3.6 3.6"></path>'+
          '</svg>';
        bindThemedPlaylistHint($('<button type="button">')
          .addClass('rico-live-karaoke')
          .html(micIcon)
          .attr('aria-label','Open karaoke view for '+songTitle),
          'Open experimental KARAOKE view for this SID')
          .on('mousedown pointerdown',function(event){event.stopPropagation();})
          .on('click',function(event){
            event.preventDefault();event.stopPropagation();
            hideReorderHint();
            // TEST384: defer ALL SID resets to the normal 5s fade +
            // prepared audio handoff, including the already-playing SID.
            // It starts at 00:00 only AFTER the previous audio fades.
            if(preview)preview.playFrom(index,true);
            else{
              requestSidSwitch(index,'manual',true);
              if(window.SpotySidKaraoke)
                window.SpotySidKaraoke.open(item,index);
              showLivePlaylist(false);
            }
          })
          .appendTo(karaokeSlot);
        karaokeSlot.appendTo(wrap);
        } // Only registered Karaoke entries receive a MIC.
        // TEST375: one tiny S at the far RIGHT of the song cell, immediately
        // BEFORE the checkbox border. A sibling button (not nested in PLAY)
        // keeps ▶ / queued markers visible and doesn't start playback.
        if(displayedShareId){
          // TEST379: shared highlight surface surrounds the outlined S,
          // including its 6px clearance before the checkbox. The clickable
          // S stays independent from the PLAY button and ▶ marker.
          var shareSlot=$('<span>').addClass('rico-live-song-share-slot');
          bindThemedPlaylistHint($('<button type="button">')
            .addClass('rico-live-song-share').text('S')
            .attr('aria-label','Share playlist starting at '+songTitle),
            'Copy link to the whole playlist starting at SID '+(index+1))
            .on('click',function(event){
              event.preventDefault();event.stopPropagation();
              hideReorderHint();
              void copyPlaylistShareLink(displayedShareId,
                preview?item._browseOriginalIndex:index,this,
                karaokeAvailableFor(item));
            })
            .appendTo(shareSlot);
          shareSlot.appendTo(wrap);
        }
        // TEST247: same compact control size, immediately LEFT of +.
        // Do not bubble to the underlying song PLAY/selection handler.
        var checkLabel=$('<label>').addClass('rico-live-batch-toggle')
          .attr('aria-label','Select '+songTitle+' for batch actions');
        $('<input type="checkbox">').addClass('rico-live-batch-check')
          .prop('checked',preview?preview.selected.has(item):batchSelectedSids.has(item))
          .attr('aria-label','Select '+songTitle)
          .on('click mousedown pointerdown',function(event){event.stopPropagation();})
          .on('change',function(event){
            event.stopPropagation();
            var selectedSet=preview?preview.selected:batchSelectedSids;
            if(this.checked)selectedSet.add(item);
            else selectedSet.delete(item);
            wrap.toggleClass('rico-live-batch-checked',this.checked);
            if(preview){
              $('#ricoLiveCount').text('('+list.length+
                (preview.selected.size?' · '+preview.selected.size+' CHECKED':'')+')');
            }else{
              updateCheckedSidCount();
              updateBatchArrowAvailability();
            }
          }).appendTo(checkLabel);
        wrap.toggleClass('rico-live-batch-checked',
          preview?preview.selected.has(item):batchSelectedSids.has(item));
        checkLabel.appendTo(wrap);
        bindThemedPlaylistHint($('<button type="button">').addClass('rico-live-add').text('+')
          .attr('aria-label','Add '+songTitle+' to selected remix'),
          'Add to selected REMIX PLAYLIST without changing playback')
          .on('click',function(event){
            event.stopPropagation();hideReorderHint();
            if(preview){
              var selected=browseSelectedIndices();
              if(selected.length)selected.forEach(function(i){void browseAddToRemix(i);});
              else void browseAddToRemix(index);
            }else if(checkedSidIndices().length)void bulkAddCheckedSids();
            else void addRemixTrack(index);
          })
          .appendTo(wrap);
        if(showCustomControls){
        var artistPosition=artistPositions&&artistPositions[index];
        var canMoveUp=artistPosition?artistPosition.position>0:index>0;
        var canMoveDown=artistPosition
          ?artistPosition.position<artistPosition.indices.length-1:index<list.length-1;
        function moveWithinVisibleGroup(step){
          if(preview){browseMoveSong(index,step);return;}
          if(checkedSidIndices().length){bulkMoveCheckedSids(step);return;}
          if(!artistPosition){moveLiveSong(index,step);return;}
          var next=Math.max(0,Math.min(artistPosition.indices.length-1,
            artistPosition.position+step));
          var destination=artistPosition.indices[next];
          if(destination!==index)moveLiveSong(index,destination-index);
        }
        bindReorderArrows($('<button type="button">').addClass('rico-live-move')
          .toggleClass('rico-ranked-disabled',isRanked).text('↑')
          .attr('data-single-disabled',String(!canMoveUp))
          .prop('disabled',isRanked||savingCommunityEdits||
            (!hasCheckedBatch&&!canMoveUp)),-1,moveWithinVisibleGroup)
          .appendTo(wrap);
        bindReorderArrows($('<button type="button">').addClass('rico-live-move')
          .toggleClass('rico-ranked-disabled',isRanked).text('↓')
          .attr('data-single-disabled',String(!canMoveDown))
          .prop('disabled',isRanked||savingCommunityEdits||
            (!hasCheckedBatch&&!canMoveDown)),1,moveWithinVisibleGroup)
          .appendTo(wrap);
        if(preview||!activePublicCollection){
        bindThemedPlaylistHint($('<button type="button">').addClass('rico-live-remove')
          .toggleClass('rico-ranked-disabled',isRanked).text('×')
          .attr('aria-label','Remove '+songTitle+' temporarily')
          .prop('disabled',isRanked),
          isRanked?'Fixed original ranking entry':'Remove song temporarily')
          .on('click',function(event){
            event.stopPropagation();hideReorderHint();
            if(preview)browseRemoveSong(index);
            else if(checkedSidIndices().length)bulkRemoveCheckedSids();
            else removeLiveSong(index);
          })
          .appendTo(wrap);
        }
        }
        wrap.appendTo(holder);
      }else{
        if(artistGroups)groupedRowsByIndex[index]=row[0];
        row.appendTo(holder);
      }
    }
    function finishPaint(){
      if(xpPaintToken!==xpLivePaintSerial)return;
      if(!preview&&activeCsdbRankDisplay){
      while(nextCsdbRank<activeCsdbRankDisplay.items.length){
        if(isDemoRankDisplay())appendCsdbHeading(nextCsdbRank);
        else if(!activeCsdbRankDisplay.trackCounts[nextCsdbRank])appendPendingCsdbRow(nextCsdbRank);
        nextCsdbRank++;
      }
    }
    // Metadata is resolved with the same SID parser used for PLAY.
    // No audio is started and no new row controls are created.
    if(preview&&preview.hydrateVisible){
      if(scrollNode){
        scrollNode.removeEventListener('scroll',preview._onScroll);
        scrollNode.addEventListener('scroll',preview._onScroll,{passive:true});
      }
      preview.hydrateVisible();
    }
    // Save remains fixed in the header, not in the scrolling track list.
    // TEST96: never force scrolling on a manual selection or a render refresh.
    // Follow the newly playing row only on NEXT/AUTO, within this list's scrollbox.
    if(!followPlayingRowOnce && scrollNode)scrollNode.scrollTop=previousScroll;
    if(followPlayingRowOnce && liveVisible){
      followPlayingRowOnce=false;
      var activeRow=holder.find('.rico-live-active')[0],scroller=holder[0];
      if(activeRow&&scroller){
        var activeRect=activeRow.getBoundingClientRect(),boxRect=scroller.getBoundingClientRect();
        if(activeRect.top<boxRect.top)scroller.scrollTop-=boxRect.top-activeRect.top+4;
        else if(activeRect.bottom>boxRect.bottom)scroller.scrollTop+=activeRect.bottom-boxRect.bottom+4;
      }
    }
    if(!preview&&((activeReferenceStream&&list.length>=1000)||
       (window.SpotySidLegacy&&window.SpotySidLegacy.enabled&&!activeCsdbRankDisplay))){
      largePlaylistPainted={stream:activeReferenceStream,list:list,
        revision:largePlaylistStructureRevision,count:list.length,
        rowsByIndex:groupedRowsByIndex,
        active:typeof player.sidListIndex==='number'?player.sidListIndex:-1,
        selected:typeof selectedLiveIndex==='number'?selectedLiveIndex:-1,
        queued:typeof queuedLiveIndex==='number'?queuedLiveIndex:-1};
    }
    if(xpChunked){
        xpLivePaintPending=false;
        xpLivePaintList=null;
        // Rows drawn before playSong() are corrected from the current
        // player state without re-creating the list.
        if(largePlaylistPainted){
          largePlaylistPainted.active=-1;
          largePlaylistPainted.selected=-1;
          largePlaylistPainted.queued=-1;
          paintLargePlaylistMarkers(true);
        }
    }
    }
    var xpVisualCursor=0;
    function paintNextXPChunk(){
      if(xpPaintToken!==xpLivePaintSerial)return;
      var chunkSize=ricoDualWindowsVisible()?8:16;
      var limit=xpChunked?Math.min(xpVisualCursor+chunkSize,visualRows.length):
        visualRows.length;
      for(;xpVisualCursor<limit;xpVisualCursor++)
        appendVisualRow(visualRows[xpVisualCursor]);
      if(xpVisualCursor<visualRows.length){
        xpLivePaintTimer=setTimeout(paintNextXPChunk,
          ricoDualWindowsVisible()?(ricoAudioNeedsHeadroom()?140:85):40);
        return;
      }
      xpLivePaintTimer=null;
      finishPaint();
    }
    paintNextXPChunk();
  }

  $('#ricoLiveSave').on('click',async function(event){
    event.stopPropagation();
    if(loadedRankedPlaylist||!customActive)return;
    var pendingDraft=remixDrafts.find(function(d){
      return d.remoteEditId&&Array.isArray(d.baseTracks)&&
        ((activeRemixDraftId&&d.id===activeRemixDraftId)||
          (activePublicPlaylist&&d.remoteEditId===activePublicPlaylist.remoteId)||
          (customActive&&loadedPlaylistTitle===d.name&&loadedPlaylistCreator===d.creator))&&
        remixTrackKeys(d.tracks)!==remixTrackKeys(d.baseTracks);
    });
    if(pendingDraft){await publishRemix(pendingDraft.id);return;}
    if(activeRemixDraftId){
      var linkedDraft=remixDrafts.find(function(d){
        return d.id===activeRemixDraftId&&d.remoteEditId;
      });
      if(linkedDraft&&activeLocalOrderDirty){
        try{syncPlayingRemixOrder(linkedDraft);}
        catch(error){$('#ricoLiveStatus').text('REPUBLISH failed: '+error.message);return;}
        await publishRemix(linkedDraft.id);
        return;
      }
    }
    if(activePublicPlaylist||activePublicCollection){await savePublicRemovals();return;}
    if(isOldSidCurated()){
      try{await adoptOldSidCollection();}
      catch(error){$('#ricoLiveStatus').text('SAVE failed: '+error.message);}
      return;
    }
    if(!activeLocalOrderDirty)return;
    try{
      if(activeRemixDraftId){
        var draft=remixDrafts.find(function(d){return d.id===activeRemixDraftId;});
        if(!draft)throw Error('REMIX draft no longer exists. Reload before saving.');
        syncPlayingRemixOrder(draft);
        $('#ricoLiveStatus').text('REMIX order saved in this browser. PUBLISH requests the beta key.');
      }else{
        if(typeof window.ricoSaveCurrentPlaylistLocal!=='function')
          throw Error('Local playlist storage unavailable.');
        await window.ricoSaveCurrentPlaylistLocal();
      }
    }catch(error){$('#ricoLiveStatus').text('SAVE failed: '+error.message);}
  });

  $('#ricoLiveCreateD81').on('click',function(event){
    event.preventDefault();event.stopPropagation();
    if(communityBrowsePreview){ricoD81Preview(communityBrowsePreview,this.closest('#ricoLivePlaylist'));return;}
    if(!landingPlaylists)ricoOpenD81(customActive?(loadedPlaylistTitle||'CUSTOM PLAYLIST'):'GAMES',player.sidList||[],activeReferenceTracks,!customActive,customActive?(loadedPlaylistCreator||(loadedPlaylistTitle?'Unknown curator':'You')):'Original collection',this.closest('#ricoLivePlaylist'));
  });
  $('#ricoLiveShare').on('click',function(event){
    event.preventDefault();
    var visibleId=communityBrowsePreview?
      (communityBrowsePreview.item.remoteId||communityBrowsePreview.item.id||''):
      activeSharePlaylistId;
    if(visibleId)void copyPlaylistShareLink(visibleId);
  });
  // TEST315: close the browser only after a real PLAY successfully loads.
  // Never close it on a failed/stale load or for background song advances.
  function closeChooseAfterPlaylistPlay(applied){
    if(applied===false)return false;
    var manager=player.dialogManager;
    if(manager&&manager.dialogShown==='chooseSidDialog'){
      // TEST405: discard hover/focus hints for controls in MOS before
      // the new playlist takes that screen position.
      if(window.ricoDismissTransientHints)window.ricoDismissTransientHints();
      var dialog=document.getElementById('chooseSidDialog');
      if(dialog&&document.activeElement&&
         dialog.contains(document.activeElement)&&
         typeof document.activeElement.blur==='function')
        document.activeElement.blur();
      manager.hideDialog('chooseSidDialog');
    }
    return true;
  }
  function showLivePlaylist(visible) {
    liveVisible = !!visible;
    if(!liveVisible && communityBrowsePreview){
      clearCommunityBrowse();removePlayingWindow();ricoPrimaryBrowseKey='';
    }
    // TEST314: hiding PLAYLIST always returns directly to the oscilloscope.
    // Never leave CHOOSE A SID visible underneath the floating playlist.
    if(!liveVisible&&player.dialogManager&&
       player.dialogManager.dialogShown==='chooseSidDialog')
      player.dialogManager.hideDialog('chooseSidDialog');
    // A flex column keeps the playlist scrolling inside a shorter panel.
    $('#ricoLivePlaylist').css('display', liveVisible ? 'flex' : 'none');
    $('#ricoPlaylistToggle').attr('aria-pressed', liveVisible ? 'true' : 'false')
      .toggleClass('rico-playlist-on', liveVisible);
    if (liveVisible) renderLivePlaylist();
  }

  // TEST08: Drag by the title bar; resize vertically by the bottom handle.
  // Only the playlist panel is touched; audio and SID routines are unchanged.
  (function initMovablePlaylist() {
    var panel = document.getElementById('ricoLivePlaylist');
    var header = document.getElementById('ricoLivePlaylistHeader');
    var grip = document.getElementById('ricoLiveResizeGrip');
    var widthGrip = document.getElementById('ricoLiveWidthGrip');
    if (!panel || !header || !grip || !widthGrip) return;
    var movement = null;
    // TEST51: open the floating playlist centered, leaving the oscilloscope visible.
    // The position remains fully user-adjustable by dragging the header.
    function centerFloatingPlaylistOnStartup() {
      var rect=panel.getBoundingClientRect();
      if(!rect.width || !rect.height)return;
      // Center inside the available workspace above the bottom playback controls.
      var controls=document.getElementById('sidControls');
      var controlsHeight=controls?controls.getBoundingClientRect().height:35;
      var availableHeight=Math.max(120,window.innerHeight-controlsHeight);
      panel.style.left=Math.max(0,Math.round((window.innerWidth-rect.width)/2))+'px';
      panel.style.top=Math.max(8,Math.round((availableHeight-rect.height)/2))+'px';
      panel.style.right='auto';
      panel.style.bottom='auto';
    }
    centerFloatingPlaylistOnStartup();
    // Correct layout once the initial page geometry is finalized; never re-center
    // after the user has moved or resized the panel.
    if(window.requestAnimationFrame)window.requestAnimationFrame(centerFloatingPlaylistOnStartup);
    function clamp(value, minimum, maximum) {
      return Math.max(minimum, Math.min(maximum, value));
    }
    function start(event, mode) {
      if (event.button !== 0 || (event.target && event.target.closest && event.target.closest('button'))) return;
      event.preventDefault();
      event.stopPropagation();
      var rect = panel.getBoundingClientRect();
      movement = { id:event.pointerId, mode:mode, x:event.clientX, y:event.clientY,
        left:rect.left, top:rect.top, width:rect.width, height:rect.height };
      // Resolve right/bottom anchoring to explicit positions for free dragging.
      panel.style.left = rect.left + 'px';
      panel.style.top = rect.top + 'px';
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      panel.style.width = rect.width + 'px';
      panel.style.height = rect.height + 'px';
    }
    header.addEventListener('pointerdown', function(event) { start(event, 'move'); });
    grip.addEventListener('pointerdown', function(event) { start(event, 'resize'); });
    widthGrip.addEventListener('pointerdown', function(event) { start(event, 'width'); });
    window.addEventListener('pointermove', function(event) {
      if (!movement || event.pointerId !== movement.id) return;
      event.preventDefault();
      var maxTop = Math.max(0, window.innerHeight - 110 - 30);
      if (movement.mode === 'move') {
        var x = clamp(movement.left + event.clientX - movement.x, 0,
          Math.max(0, window.innerWidth - movement.width));
        var y = clamp(movement.top + event.clientY - movement.y, 0, maxTop);
        panel.style.left = x + 'px';
        panel.style.top = y + 'px';
        // Keep the panel fully visible if dragged near the bottom edge.
        panel.style.height = Math.min(movement.height, Math.max(110, window.innerHeight - y - 30)) + 'px';
      } else if(movement.mode === 'width') {
        // Extend to the right; keep the panel within the viewport.
        var maxWidth=Math.max(230,window.innerWidth-movement.left-8);
        var w=clamp(movement.width+event.clientX-movement.x,
          Math.min(230,maxWidth),maxWidth);
        panel.style.width=w+'px';
      } else {
        var h = clamp(movement.height + event.clientY - movement.y, 110,
          Math.max(110, window.innerHeight - movement.top - 30));
        panel.style.height = h + 'px';
      }
    }, {passive:false});
    function finish(event) {
      if (movement && event.pointerId === movement.id) movement = null;
    }
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
    widthGrip.addEventListener('keydown',function(event){
      if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
      event.preventDefault();
      var rect=panel.getBoundingClientRect();
      var limit=Math.max(230,window.innerWidth-rect.left-8);
      panel.style.width=clamp(rect.width+(event.key==='ArrowRight'?30:-30),
        Math.min(230,limit),limit)+'px';
    });
    // Avoid passing drag events into the existing oscilloscope mouse handlers.
    $('#ricoLivePlaylist').on('mousedown', function(event) { event.stopPropagation(); });
  })();
  $('#ricoPlaylistToggle').on('click', function () {
    showLivePlaylist(!liveVisible);
  });
  // TEST314: X closes PLAYLIST onto the oscilloscope, without reopening
  // the library, altering the current selection, or interrupting playback.
  // CHOOSE A SID can still be opened explicitly with its own button.
  $('#ricoLiveClose').on('click', function () {
    showLivePlaylist(false);
    cancelPendingCommunityStartup();
  });


  // TEST369: one tiny palette-inverted SHUFFLE button, never reorders DOM/data.
  var randomSidButton=document.getElementById('ricoRandomSid');
  function syncRandomSidButton(){
    if(!randomSidButton)return;
    randomSidButton.setAttribute('aria-pressed',randomSidOn?'true':'false');
    randomSidButton.setAttribute('aria-label',randomSidOn?
      'Random playback ON. Click to restore sequential next SID.':
      'Random playback OFF. Click to randomize next SID.');
    randomSidButton.title=randomSidOn?'RANDOM ON · shuffle next SID':'RANDOM OFF · sequential';
  }
  if(randomSidButton)randomSidButton.addEventListener('click',function(event){
    event.preventDefault();
    event.stopPropagation();
    randomSidOn=!randomSidOn;
    randomSidPlan=null;
    syncRandomSidButton();
    // If enabled within 10 seconds of AUTO, select the upcoming song now.
    if(randomSidOn&&player.sampleRate)
      prepareRandomSidAhead(Math.max(0,player.autoFallbackSeconds-
        countdownElapsedSamples/player.sampleRate));
  });
  syncRandomSidButton();

  // TEST21: user-facing MM:SS; engine keeps its seconds-based fallback timer.
  function formatAutoTime(seconds) {
    var total = Math.max(5, Math.min(3600, Math.round(seconds)));
    return String(Math.floor(total / 60)).padStart(2, '0') + ':' +
      String(total % 60).padStart(2, '0');
  }
  // TEST206: unlike an editable duration, remaining time is allowed to be 00:00.
  function formatRemainingTime(seconds){
    var total=Math.max(0,Math.min(3600,Math.ceil(seconds)));
    return String(Math.floor(total/60)).padStart(2,'0')+':'+
      String(total%60).padStart(2,'0');
  }
  function renderCountdownTimer(force){
    if(countdownEditing)return;
    var duration=player.autoFallbackSeconds;
    // The player advances audio in 4096-sample buffers, not wall-clock timers.
    // It keeps counting through the outgoing fade, even after AUTO resets its
    // internal trigger counter. Pausing freezes playback and the countdown.
    var playing=player.isPlaying||player.isPaused;
    var remaining=playing?Math.max(0,duration-countdownElapsedSamples/
      (player.sampleRate||44100)):duration;
    var seconds=Math.max(0,Math.ceil(remaining));
    if(!force&&seconds===countdownShownSeconds)return;
    countdownShownSeconds=seconds;
    $('#ricoLiveTimer').val(formatRemainingTime(seconds));
    // Select next RANDOM entry ~10 seconds before song end; AUTO starts the
    // existing five-second fade at the normal timer boundary.
    prepareRandomSidAhead(remaining);
  }
  function parseAutoTime(value) {
    var match = /^\s*(\d{1,2}):(\d{1,2})\s*$/.exec(String(value));
    if (!match) return null;
    var minutes = Number(match[1]), seconds = Number(match[2]);
    if (seconds >= 60) return null;
    var total = minutes * 60 + seconds;
    return total >= 5 && total <= 3600 ? total : null;
  }
  function updateAutoTime(seconds) {
    player.autoFallbackSeconds = Math.max(5, Math.min(3600, Math.round(seconds)));
    $('#ricoFallback').val(formatAutoTime(player.autoFallbackSeconds));
    renderCountdownTimer(true);
  }
  // TEST199: known HVSC Songlengths as initial TIMER per playing SID/subtune.
  // Lazy alphabetical shards; unknown tunes retain the original 03:00.
  // Manual changes override the selected tune for the current session only.
  var songlengthShards=new Map(),manualSongTimers=new Map();
  var songlengthTicket=0,playingTimerKey=null,localTimerIds=new WeakMap();
  var nextLocalTimerId=0;
  function songTimerSource(){
    var index=player.sidListIndex,list=player.sidList||[];
    var entry=typeof index==='number'&&index>=0?list[index]:null;
    var sub=Math.max(0,Number(player.currentSubsong)||0);
    if(!entry)return null;
    var ref=customActive?(entry._hvscRef||
      (activeReferenceTracks&&activeReferenceTracks[index])):null;
    if(ref&&!ref.sidId&&typeof ref.file==='string'&&typeof ref.pack==='string'){
      var musician=/^library\/packs\/musicians\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)\.zip$/.exec(ref.pack);
      var demo=/^library\/packs\/demos\/([A-Za-z0-9_-]+)\.zip$/.exec(ref.pack);
      if((musician||demo)&&/^[^/\\]+\.sid$/i.test(ref.file)){
        var relative=musician?musician[2]+'/'+ref.file:ref.file;
        return {key:ref.pack+'|'+ref.file+'|'+sub,
          shard:'library/songlengths/'+(musician?'musicians-'+musician[1]:'demos-'+demo[1])+'.json',
          relative:relative,sub:sub};
      }
    }
    if(!localTimerIds.has(entry))localTimerIds.set(entry,++nextLocalTimerId);
    return {key:'local:'+localTimerIds.get(entry)+'|'+sub,shard:null,sub:sub};
  }
  // TEST249: The Hat (tune 1) is a standalone SID in both the FairLight
  // group and Fegolhuzz musician shelves. Its first loop ends at 01:48,
  // as confirmed by the user (03:00 countdown shows 01:12 remaining).
  // Scope the override to its exact HVSC archive entry + subtune, NOT artist,
  // group, playlist row, substring title, or any other 'Hat' composition.
  var HAT_TUNE1_END_SECONDS=108;  // User-confirmed final length (TEST249 PASS)
  var HAT_TUNE2_END_SECONDS=310; // TEST253 PASS: YouTube demo 07:15 - 02:05 = 05:10
  var HAT_TUNE3_END_SECONDS=210; // TEST257: 03:30 total; 5s fade starts at 03:25
  var HAT_TUNE4_END_SECONDS=25; // TEST258: 06:00 to 05:35 countdown = 00:25, direct/no fade
  function hatTuneNumber(source){
    if(!source||source.sub!==0)return 0;
    // Prefer identity from the exact HVSC archive, shared by musician/group.
    if(source.shard==='library/songlengths/musicians-F.json'){
      var hvsc=/^Fegolhuzz\/Hat_tune_([1-4])\.sid$/i.exec(source.relative||'');
      if(hvsc)return Number(hvsc[1]);
    }
    // Community/user playlists can have embedded SID metadata rather than
    // a pack-derived songlength key. Require Fegolhuzz identity as well.
    var index=player.sidListIndex,list=player.sidList||[];
    var entry=typeof index==='number'&&index>=0?list[index]:null;
    if(!entry)return 0;
    var name=String(entry.name||entry.title||'').trim();
    var author=String(entry.author||entry.artist||'').trim();
    var ref=entry._hvscRef||
      (activeReferenceTracks&&activeReferenceTracks[index])||null;
    var file=String((ref&&ref.file)||entry.file||'');
    var pack=String((ref&&ref.pack)||'');
    var match=/(?:^|\\|\/)Hat_tune_([1-4])\.sid$/i.exec(file);
    if(match&&(/\/Fegolhuzz\.zip$/i.test(pack)||
       /(?:Fegolhuzz|Figge Wasberger)/i.test(author)))
      return Number(match[1]);
    var label=/^The Hat \(tune ([1-4])\)$/i.exec(name);
    return label&&/(?:Fegolhuzz|Figge Wasberger)/i.test(author)?
      Number(label[1]):0;
  }
  function isHatTuneOneSource(source){return hatTuneNumber(source)===1;}
  function isHatCalibrationSource(source){
    var n=hatTuneNumber(source);
    return n>=2&&n<=4;
  }
  function loadSonglengthShard(path){
    if(!songlengthShards.has(path)){
      songlengthShards.set(path,fetch(path).then(function(response){
        if(!response.ok)throw Error('Songlength section unavailable ('+response.status+')');
        return response.json();
      }).then(function(data){
        return data&&data.format==='spotysid-songlengths'&&data.version===1&&
          data.durations&&typeof data.durations==='object'?data.durations:null;
      }).catch(function(error){
        console.warn('HVSC songlength information not available:',error);
        return null;
      }));
    }
    return songlengthShards.get(path);
  }
  function selectTentativeSidTimer(){
    var ticket=++songlengthTicket,source=songTimerSource();
    playingTimerKey=source?source.key:null;
    var override=source?manualSongTimers.get(source.key):null;
    // TEST249 PASS: tune 1 01:48 direct. TEST253 PASS: tune 2 05:10
    // (five-second fade). TEST257: tune 3 03:30 with five-second fade.
    // Tune 4 lasts 00:25, with direct handoff/no fade. Manual overrides win.
    var hatNumber=hatTuneNumber(source);
    var hatDuration=hatNumber===1?HAT_TUNE1_END_SECONDS:
      (hatNumber===2?HAT_TUNE2_END_SECONDS:
      (hatNumber===3?HAT_TUNE3_END_SECONDS:
      (hatNumber===4?HAT_TUNE4_END_SECONDS:null)));
    // TEST393: when this particular SID is recognized as Karaoke,
    // always apply its registered HVSC duration immediately (03:06).
    // The normal exact-HVSC reference and the same approved cover loaded
    // through a shared or imported playlist must use one duration rule.
    // This does NOT affect unrelated SID files or manual TIMER overrides.
    var timerSong=typeof player.sidListIndex==='number'&&player.sidList?
      player.sidList[player.sidListIndex]:null;
    var karaokeDuration=source&&source.sub===0&&
      karaokeAvailableFor(timerSong)&&window.SpotySidKaraokeMidi?
      Number(window.SpotySidKaraokeMidi.sidDurationSeconds):null;
    if(!Number.isInteger(karaokeDuration)||karaokeDuration<5||
       karaokeDuration>3600)karaokeDuration=null;
    updateAutoTime(override===undefined||override===null?
      (hatDuration===null?(karaokeDuration===null?180:karaokeDuration):hatDuration):
      override);
    if(hatDuration!==null||karaokeDuration!==null||!source||!source.shard||
       (override!==undefined&&override!==null))return;
    loadSonglengthShard(source.shard).then(function(durations){
      if(ticket!==songlengthTicket||playingTimerKey!==source.key||
         manualSongTimers.has(source.key)||!durations)return;
      var options=durations[source.relative];
      var seconds=Array.isArray(options)?options[source.sub]:null;
      if(!Number.isInteger(seconds)||seconds<5||seconds>3600)return;
      if(document.activeElement===document.getElementById('ricoLiveTimer')||
         document.activeElement===document.getElementById('ricoFallback'))return;
      updateAutoTime(seconds);
    });
  }
  function rememberManualSongTimer(){
    if(playingTimerKey)manualSongTimers.set(playingTimerKey,player.autoFallbackSeconds);
  }
  // A Playlist's AUTO TIMER is a maximum track duration, not only the fallback
  // for files without song-length metadata. Begin a five-second fade before
  // the limit, so the *next* SID starts near the displayed timer value.
  player.getAutoDurationSeconds=function(){
    // TEST257: tune 3 uses 03:30 and starts a five-second fade at 03:25.
    // Tune 1 is still PASS at 01:48 without fade; tune 2
    // is PASS with 05:10 and a 5-second fade; tune 4 is 00:25, no fade.
    var hat=hatTuneNumber(songTimerSource());
    if(hat===1||hat===4)
      return player.autoFallbackSeconds;
    return Math.max(0.1,player.autoFallbackSeconds-FADE_OUT_MS/1000);
  };
  var priorCheckAutoAdvance249=player.checkAutoAdvance;
  player.checkAutoAdvance=function(){
    // Tunes 2 and 3 follow the original timer->nextSid->5s fade pipeline.
    // Keep the zero-fade TEST249/250 override only for tunes 1 and 4.
    var hat=hatTuneNumber(songTimerSource());
    if(hat!==1&&hat!==4)
      return priorCheckAutoAdvance249.apply(this,arguments);
    if(!this.autoAdvance||!this.isPlaying||this.isPaused||
       this.autoLoading||transitionBusy||!this.sampleRate||
       this.sidListIndex===false||!this.sidList||this.sidList.length<2)return;
    if(this.autoElapsedSamples/this.sampleRate<this.autoFallbackSeconds)return;
    // The SID engine's automatic timer callback is deferred from rendering.
    // Reuse the proven immediate/silent handoff: no fade, no renderer change,
    // no global silence detector and no replay before the following SID.
    this.autoElapsedSamples=0;
    requestSidSwitch(randomSidOn?chooseRandomSidIndex():
      (this.sidListIndex+1)%this.sidList.length,'silence');
  };
  window.RICO_TEST249_HAT_TUNE1={version:249,seconds:HAT_TUNE1_END_SECONDS,
    file:'Fegolhuzz/Hat_tune_1.sid',noFade:true,
    isActive:function(){return isHatTuneOneSource(songTimerSource());}};
  window.RICO_TEST258_HAT_TUNE4={version:258,seconds:HAT_TUNE4_END_SECONDS,
    tunes:[4],noFade:true,
    activeTune:function(){return hatTuneNumber(songTimerSource());}};
  window.RICO_TEST253_HAT_TUNE2={version:253,seconds:HAT_TUNE2_END_SECONDS,
    fadeSeconds:FADE_OUT_MS/1000,file:'Fegolhuzz/Hat_tune_2.sid',
    active:function(){return hatTuneNumber(songTimerSource())===2;}};
  window.RICO_TEST254_HAT_TUNE3={version:257,seconds:HAT_TUNE3_END_SECONDS,
    fadeSeconds:FADE_OUT_MS/1000,file:'Fegolhuzz/Hat_tune_3.sid',
    active:function(){return hatTuneNumber(songTimerSource())===3;}};
  $('#ricoLiveTimer').on('focus',function(){
    // Editing always starts from the full duration, not the remaining time.
    countdownEditing=true;
    countdownEditOriginal=formatAutoTime(player.autoFallbackSeconds);
    countdownEditSongTicket=songlengthTicket;
    this.value=countdownEditOriginal;
    this.select();
  }).on('blur',function(){
    var typed=String(this.value).trim();
    var changed=typed!==countdownEditOriginal&&
      countdownEditSongTicket===songlengthTicket;
    countdownEditing=false;
    if(changed){
      var parsed=parseAutoTime(typed);
      if(parsed!==null){
        updateAutoTime(parsed);
        rememberManualSongTimer();
      }
    }
    renderCountdownTimer(true);
  }).on('keydown keyup keypress mousedown mouseup click dblclick',function(e){
    e.stopPropagation();
    if(e.type==='keydown'&&e.key==='Enter'){e.preventDefault();this.blur();}
  });

  function refreshTabs() {
    $('#ricoCommunityTab').toggleClass('rico-selected-tab',browserTab==='community');
    $('#ricoDefaultTab').toggleClass('rico-selected-tab',browserTab==='games');
    $('#ricoCustomTab').toggleClass('rico-selected-tab',browserTab==='local');
    $('#ricoHvscTab').toggleClass('rico-selected-tab',browserTab==='hvsc');
    $('#ricoDemosTab').toggleClass('rico-selected-tab',browserTab==='demos');
    $('#ricoOnefileTab').toggleClass('rico-selected-tab',browserTab==='onefile');
    $('#ricoGroupsTab').toggleClass('rico-selected-tab',browserTab==='groups');
    $('#ricoMusiciansTab').toggleClass('rico-selected-tab',browserTab==='musicians');
    $('#ricoLibraryTab').toggleClass('rico-selected-tab',browserTab==='library');
    $('#ricoOurCollectionTab').toggleClass('rico-selected-tab',browserTab==='ours');
    $('#ricoCustomCount').text(custom.length + ' SID');
    $('#ricoFallback').val(formatAutoTime(player.autoFallbackSeconds));
    renderCountdownTimer(true);
    $('#ricoPlaylistStatus').text(customActive
      ? (custom.length ? custom.length + ' local SID files ready (session only).' : 'Select SID files or a folder to create your custom list.')
      : 'Original 22 SID playlist. Your local files remain available in CUSTOM.');
  }
  function activate(mode) {
    // TEST173: leaving custom playback restores native TinySID immediately.
    if(mode!=='custom'&&window.RicoLftMode)window.RicoLftMode.deactivate();
    resetCsdbRankDisplay();
    resetSoftTransition(true);
    var wantCustom = mode === 'custom';
    if(!wantCustom&&activeReferenceStream){
      activeReferenceStream.cancel();activeReferenceStream=null;
      referenceSwitchSerial++;
    }
    if (wantCustom === customActive) {
      refreshTabs();
      return;
    }
    player.isPlaying = false;
    player.isPaused = false;
    player.autoElapsedSamples = 0;
    countdownElapsedSamples=0;
    renderCountdownTimer(true);
    $('#playButton').text('Play');
    customActive = wantCustom;
    if (!wantCustom) {
      loadedPlaylistTitle = ''; loadedPlaylistCreator = '';
      batchSelectedSids.clear();
      activeSharePlaylistId='';
    }
    player.sidList = wantCustom ? custom : originalList;
    player.sidListIndex = false;
    player.songInfo = {};
    player.setPath('');
    player.showSIDInfo(false);
    player.initFileSelection();
    renderLivePlaylist();
    refreshTabs();
  }
  function loadCustomIndex(index) {
    if (!customActive) activate('custom');
    if (index < 0 || index >= custom.length) return;
    var item = custom[index];
    if(item._hvscRef&&!item.localBytes&&activeReferenceStream){
      // Also protect direct selections outside the floating fade controller.
      var stream=activeReferenceStream,serial=++referenceSwitchSerial;
      $('#ricoLiveStatus').text('Loading SID from HVSC: '+item.name);
      stream.loadSlot(item).then(function(){
        if(activeReferenceStream!==stream||serial!==referenceSwitchSerial||!customActive)return;
        var target=custom.indexOf(item);
        if(target>=0)loadCustomIndex(target);
      }).catch(function(error){
        if(activeReferenceStream===stream&&serial===referenceSwitchSerial)
          $('#ricoLiveStatus').text('SID could not be loaded: '+error.message);
      });
      return;
    }
    player.initWebAudio();
    player.sidListIndex = index;
    player.setPath('');
    player.autoLoading = true;
    try {
      // Only the verified LFT.zip progressive slot may enter the experimental WASM.
      // TEST177: every song, in any v2/REMIX playlist, carries its own
      // approved HVSC reference. Switch engines by track, never by list title.
      var selectedRef=item._hvscRef||
        (activeReferenceTracks&&activeReferenceTracks[index])||null;
      var experimentalApproved=window.RicoLftMode
        ?window.RicoLftMode.approveTrustedReference(selectedRef):false;
      // TEST210: console-only audit of the exact route the listener selected.
      // This does not modify playback, playlist data, or any SID volume.
      if(/mujer[ _.-]*amante/i.test([item.name,item.file].join(' ')))
        console.info('[TEST210 Mujer Amante] selected SID',{
          name:item.name,pack:selectedRef&&selectedRef.pack,
          file:selectedRef&&selectedRef.file,
          sidId:!!(selectedRef&&selectedRef.sidId),
          bytes:item.localBytes&&item.localBytes.length,
          reSIDfpApproved:experimentalApproved
        });
      var loaded = player.loadSIDData(item.localBytes);
      if (loaded === false) {
        player.initFileSelection();
        renderLivePlaylist();
        $('#ricoPlaylistStatus').text('Unsupported by SID engine: ' + item.file + ' (' + item.sidFormat + '). Select another SID.');
        $('#ricoLiveStatus').text('Cannot play: ' + item.file + ' — unsupported by current SID engine.');
        return;
      }
      $('#ricoLiveStatus').text('');
      // Engine determines actual initial subtune from the SID header.
      player.initFileSelection();
      renderPlaybackStatus();
    } catch (error) {
      player.autoLoading = false;
      player.isPlaying = false;
      console.error('Local SID load failed', item.file, error);
      $('#ricoPlaylistStatus').text('Could not play ' + item.file);
      $('#ricoLiveStatus').text('Could not play ' + item.file);
    }
  }
  player.nextSid = function () {
    var list=player.sidList||[];
    if(!list.length)return;
    var current=transitionBusy&&queuedLiveIndex!==null?queuedLiveIndex:player.sidListIndex;
    var next=randomSidOn?chooseRandomSidIndex():
      (current===false?0:(current+1)%list.length);
    requestSidSwitch(next,'next');
  };
  player.popPath = function () {
    if (!customActive) defaultPopPath.apply(player, arguments);
  };
  player.initFileSelection = function () {
    // TEST348: never let an old XP list continue appending rows after a
    // playlist replacement, browser tab change or another file selection.
    var localPaintToken=++xpLocalPaintSerial;
    if(xpLocalPaintTimer!==null){clearTimeout(xpLocalPaintTimer);xpLocalPaintTimer=null;}
    if (browserTab === 'games' || (browserTab === 'community' && !customActive)) {
      // TEST37: GAMES is a compact metadata-only list, no artwork.
      var gamesHolder = $('#sidList').empty();
      originalList.forEach(function(item,index){
        var gameRow = $('<button type="button">').addClass('rico-game-row');
        if (!customActive && index === player.sidListIndex) gameRow.addClass('rico-active-row');
        $('<span>').addClass('rico-game-number').text(index+1).appendTo(gameRow);
        $('<span>').addClass('rico-game-title').text(item.name || item.file || ('SID '+(index+1))).appendTo(gameRow);
        $('<span>').addClass('rico-game-author').text(formatArtistCredit(item.author || 'Unknown artist')).appendTo(gameRow);
        $('<span>').addClass('rico-game-year').text(item.released || '').appendTo(gameRow);
        gameRow.on('click',function(){
          // Selecting a game explicitly replaces the current playback source.
          landingPlaylists=false;
          if(customActive) activate('default');
          player.sidListIndex=index;
          player.loadSID('sids/'+item.file);
          player.setPath(item.id);
          player.initFileSelection();
        });
        gameRow.appendTo(gamesHolder);
      });
      renderLivePlaylist();
      refreshTabs();
      return;
    }
    var holder = $('#sidList').empty();
    // TEST348: USER LOCAL browser is retired (TEST72). On XP, don't
    // construct its duplicate 1,376-row DOM while the visible player is
    // already building the playlist. The visible live list remains intact.
    if(xpLongList(custom.length)&&browserTab!=='local'){
      renderLivePlaylist();
      refreshTabs();
      return;
    }
    if (!custom.length) {
      $('<div>').addClass('rico-empty').text('No local SID files loaded. Use ADD SID FILES, ADD FOLDER or drop them here.').appendTo(holder);
    }
    function appendLocalRow(item,index){
      var row = $('<div>').addClass('rico-local-row').attr('title', item.file);
      if (customActive && index === player.sidListIndex) row.addClass('rico-active-row');
      $('<span>').addClass('rico-row-index').text(('0' + (index + 1)).slice(-2)).appendTo(row);
      $('<span>').addClass('rico-row-title').text(item.name).appendTo(row);
      $('<span>').addClass('rico-row-author').text(formatArtistCredit(item.author)).appendTo(row);
      $('<span>').addClass('rico-row-subs').text(item.numSubtunes + (item.numSubtunes === 1 ? ' sub' : ' subs')).appendTo(row);
      row.on('click', function () { loadCustomIndex(index); });
      row.appendTo(holder);
    }
    // XP/long list: paint just 16 rows now and leave the main thread
    // available for the first SID and Web Audio callbacks. Other browsers
    // retain their original all-at-once renderer.
    var xpChunkedLocal=xpLongList(custom.length),localNext=0;
    function paintLocalChunk(){
      if(localPaintToken!==xpLocalPaintSerial)return;
      var end=xpChunkedLocal?Math.min(localNext+16,custom.length):custom.length;
      for(;localNext<end;localNext++)
        appendLocalRow(custom[localNext],localNext);
      if(localNext<custom.length)
        xpLocalPaintTimer=setTimeout(paintLocalChunk,50);
      else xpLocalPaintTimer=null;
    }
    paintLocalChunk();
    renderLivePlaylist();
    refreshTabs();
  };

  // TEST221: one small progress bar for an entire imported batch. Always
  // describe real work; never show archived until D1 and bytes are verified.
  function reportSidImport(stage,done,total){
    var root=document.getElementById('ricoImportProgress');
    if(!root)return;
    var label=document.getElementById('ricoImportProgressLabel');
    var count=document.getElementById('ricoImportProgressCount');
    var fill=document.getElementById('ricoImportProgressFill');
    var n=Math.max(0,Number(done)||0),size=Math.max(0,Number(total)||0);
    root.hidden=false;
    if(label)label.textContent=stage;
    if(count)count.textContent=size?Math.floor(Math.min(size,n))+' / '+size:'';
    if(fill)fill.style.width=(size?Math.min(100,100*n/size):0)+'%';
  }
  // Browser file handles are kept in memory. Only beta-key-approved,
  // confirmed, distinct NO HVSC bytes may reach our community storage.
  async function importFiles(inputFiles) {
    if (importing) return;
    // A new manual import is never the published LFT list.
    if(window.RicoLftMode)window.RicoLftMode.deactivate();
    var files = Array.from(inputFiles || []).filter(function (file) {
      return file && file.size >= 118; // Validate actual PSID/RSID header, not extension.
    });
    if (!files.length) {
      $('#ricoPlaylistStatus').text('No SID files found.');
      return;
    }
    importing=true;
    var accepted=0,rejected=0,newlyImported=[];
    try{
      reportSidImport('ANALYZING',0,files.length);
      for(var i=0;i<files.length;i++){
        try{
          var buf=new Uint8Array(await files[i].arrayBuffer());
          var parsed=parseSID(buf,files[i]);
          if(!parsed){
            rejected++;
            console.warn('Not a PSID/RSID header:',files[i].name);
          }else{
            parsed.id='local-'+(importedSidEntries.length+accepted);
            importedSidEntries.push(parsed);
            custom.push(parsed);
            newlyImported.push(parsed);
            accepted++;
          }
        }catch(error){
          rejected++;
          console.warn('SID read failed:',files[i].name,error);
        }
        reportSidImport('ANALYZING',i+1,files.length);
      }
      renderImportedSidList();
      if(accepted){
        activeSharePlaylistId='';
        loadedPlaylistTitle='';
        loadedPlaylistCreator='';
        if(!customActive)activate('custom');
        else player.initFileSelection();
        if(player.sidListIndex===false)loadCustomIndex(0);
        renderLivePlaylist();
        showLivePlaylist(true);
      }
      if(!newlyImported.length){
        reportSidImport('DONE',files.length,files.length);
        $('#ricoPlaylistStatus').text('0 SID · '+rejected+' skipped');
        return;
      }
      if(!window.RicoSidImport||typeof window.RicoSidImport.analyze!=='function')
        throw Error('SID comparison module unavailable');
      var audit=await window.RicoSidImport.analyze(newlyImported,{
        apiBase:communityWriteApi,progress:reportSidImport
      });
      var pending=newlyImported.filter(function(e){
        return !e._hvscRef&&!e._noHvscAssetId;
      });
      // Archiving is optional and always requests the existing beta key.
      // No automatic upload is permitted before all HVSC comparisons succeed.
      if(pending.length)await startNoHvscArchive(pending,false,reportSidImport);
      var hvsc=newlyImported.filter(function(e){return !!e._hvscRef;}).length;
      var archived=newlyImported.filter(function(e){return !!e._noHvscAssetId;}).length;
      var local=newlyImported.length-hvsc-archived;
      reportSidImport('DONE',1,1);
      var stats='HVSC '+hvsc+' · NO HVSC '+archived;
      if(audit.repeated)stats+=' · DUP '+audit.repeated;
      if(local)stats+=' · LOCAL '+local;
      if(rejected)stats+=' · SKIPPED '+rejected;
      $('#ricoPlaylistStatus').text(stats+' · SAVE LIST to keep your playlist');
      renderImportedSidList();
      renderLivePlaylist();
    }catch(error){
      // Failure of a network/hash check never mislabels an SID as "not HVSC".
      // Keep ALL original bytes in the browser; no archive PUT on uncertainty.
      reportSidImport('CHECK FAILED',0,0);
      $('#ricoPlaylistStatus').text('LOCAL ONLY · '+error.message);
      console.warn('SID import check not completed; originals remain local:',error);
    }finally{
      importing=false;
    }
  }

  function getEntryFiles(entry) {
    return new Promise(function (resolve) {
      if (!entry) return resolve([]);
      if (entry.isFile) {
        entry.file(function (file) { resolve([file]); }, function () { resolve([]); });
      } else if (entry.isDirectory) {
        var reader = entry.createReader(), all = [];
        function step() {
          reader.readEntries(function (batch) {
            if (!batch.length) {
              Promise.all(all.map(getEntryFiles)).then(function (nested) {
                resolve([].concat.apply([], nested));
              });
              return;
            }
            all.push.apply(all, batch);
            step();
          }, function () { resolve([]); });
        }
        step();
      } else resolve([]);
    });
  }
  async function droppedFiles(dataTransfer) {
    var items = Array.from(dataTransfer.items || []);
    var entries = items.map(function (it) {
      return it.webkitGetAsEntry ? it.webkitGetAsEntry() : null;
    }).filter(Boolean);
    if (entries.length) {
      var nested = await Promise.all(entries.map(getEntryFiles));
      return [].concat.apply([], nested);
    }
    return Array.from(dataTransfer.files || []);
  }

  $('#sidfile').attr('multiple', 'multiple').off('change').on('change', function () {
    importFiles(this.files);
    this.value = '';
  });
  $('#ricoFolderPicker').on('change', function () {
    importFiles(this.files);
    this.value = '';
  });
  $('#sidFileOpen').off('click').on('click', function () {
    document.getElementById('sidfile').click();
  });
  $('#ricoAddFiles').on('click', function () { document.getElementById('sidfile').click(); });
  $('#ricoAddFolder').on('click', function () { document.getElementById('ricoFolderPicker').click(); });
  // TEST43: tab clicks are browse-only. Playback changes only via LOAD/track selection.
  $('#ricoClearList').on('click', function () {
    importedSidEntries.length=0;renderImportedSidList();
    custom.length = 0;
    loadedPlaylistTitle = '';
    activeSharePlaylistId='';
    if (customActive) {
      player.isPlaying = false;
      player.sidListIndex = false;
      $('#playButton').text('Play');
      player.initFileSelection();
      renderLivePlaylist();
    }
    refreshTabs();
  });
  $('#ricoFallback').on('change blur', function () {
    var entered = parseAutoTime(this.value);
    updateAutoTime(entered === null ? player.autoFallbackSeconds : entered);
    if(entered!==null)rememberManualSongTimer();
  });
  $('#ricoFallback').on('keydown', function (event) {
    if (event.key === 'Enter') { this.blur(); event.preventDefault(); event.stopPropagation(); }
  });
  $('#ricoFallbackMinus').on('click', function () {
    var entered = parseAutoTime($('#ricoFallback').val());
    updateAutoTime((entered === null ? player.autoFallbackSeconds : entered) - 10);
    rememberManualSongTimer();
  });
  $('#ricoFallbackPlus').on('click', function () {
    var entered = parseAutoTime($('#ricoFallback').val());
    updateAutoTime((entered === null ? player.autoFallbackSeconds : entered) + 10);
    rememberManualSongTimer();
  });
  $('#ricoDropZone').off('drop').on('drop.ricoPlaylist', async function (event) {
    event.preventDefault();
    event.stopPropagation();
    var transfer = event.originalEvent && event.originalEvent.dataTransfer;
    if (transfer) await importFiles(await droppedFiles(transfer));
    $('#ricoDropZone').removeClass('rico-dragging');
  });
  $('#ricoDropZone').on('dragenter dragover', function (event) {
    event.preventDefault();
    $(this).addClass('rico-dragging');
  }).on('dragleave', function () { $(this).removeClass('rico-dragging'); });


  // TEST73: truly separate IMPORT SID window; Community catalog never shows these controls.
  (function initImportSidWindow(){
    var panel=document.getElementById('ricoImportSidWindow');
    var opener=document.getElementById('ricoImportSidButton');
    var closer=document.getElementById('ricoImportSidClose');
    var header=document.getElementById('ricoImportSidHeader');
    if(!panel||!opener||!closer)return;
    opener.addEventListener('click',function(event){
      event.stopPropagation();panel.style.display='flex';
      renderImportedSidList();
      opener.setAttribute('aria-expanded','true');
    });
    closer.addEventListener('click',function(event){
      event.stopPropagation();panel.style.display='none';
      opener.setAttribute('aria-expanded','false');
    });
    ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
      panel.addEventListener(type,function(event){
        if(event.target.closest('input,select,button'))event.stopPropagation();
      });
    });
    var drag=null;
    if(header) {
      header.addEventListener('pointerdown',function(e){
        if(e.button!==0||e.target.closest('button'))return;
        var rect=panel.getBoundingClientRect();
        drag={x:e.clientX,y:e.clientY,l:rect.left,t:rect.top};
        if(header.setPointerCapture)header.setPointerCapture(e.pointerId);
        e.preventDefault();e.stopPropagation();
      });
      header.addEventListener('pointermove',function(e){
        if(!drag)return;
        panel.style.left=Math.max(0,Math.min(window.innerWidth-panel.offsetWidth,drag.l+e.clientX-drag.x))+'px';
        panel.style.top=Math.max(0,Math.min(window.innerHeight-40,drag.t+e.clientY-drag.y))+'px';
        panel.style.transform='none';
        e.stopPropagation();
      });
      header.addEventListener('pointerup',function(){drag=null;});
      header.addEventListener('pointercancel',function(){drag=null;});
    }
  })();

  // TEST09: self-contained JSON playlists, local IndexedDB storage.
  // No server upload, changes to the SID emulation engine, or automatic disclosure.
  (function playlistPersistence() {
    var MAX_BYTES = 64 * 1024 * 1024;
    var nameEl = document.getElementById('ricoSavedName');
    var listEl = document.getElementById('ricoSavedSelect');
    var fileEl = document.getElementById('ricoJsonImport');
    var stateEl = document.getElementById('ricoSavedStatus');
    var currentId = '';
    if (!nameEl || !listEl || !fileEl || !stateEl) return;
    // Original player calls preventDefault on window mousedown, blocking text-field focus.
    // Isolate this editable field from that legacy mouse handler without changing SID playback.
    ['mousedown','mouseup','pointerdown','pointerup','click','dblclick'].forEach(function(type) {
      nameEl.addEventListener(type,function(event){event.stopPropagation();});
    });
    ['keyup','keydown','keypress'].forEach(function(type) {
      nameEl.addEventListener(type,function(event){event.stopPropagation();});
    });
    var libraryEl = document.getElementById('ricoSavedLibrary');

    function say(text) { stateEl.textContent = text; }
    function openDatabase() {
      return new Promise(function(resolve, reject) {
        if (!window.indexedDB) return reject(Error('Local database unavailable'));
        var request = indexedDB.open('ricos-sid-playlists', 1);
        request.onupgradeneeded = function() {
          if (!request.result.objectStoreNames.contains('playlists'))
            request.result.createObjectStore('playlists', {keyPath:'id'});
        };
        request.onsuccess = function(){resolve(request.result);};
        request.onerror = function(){reject(request.error || Error('Database error'));};
      });
    }
    async function dbCall(mode, operation) {
      var db = await openDatabase();
      return new Promise(function(resolve, reject) {
        var tx = db.transaction('playlists', mode);
        var request = operation(tx.objectStore('playlists'));
        var result;
        request.onsuccess = function(){result = request.result;};
        request.onerror = function(){reject(request.error || Error('Database request failed'));};
        tx.oncomplete = function(){db.close();resolve(result);};
        tx.onabort = function(){db.close();reject(tx.error || Error('Database transaction failed'));};
      });
    }
    function encode(bytes) {
      var chunks=[];
      for (var i=0; i<bytes.length; i+=8192)
        chunks.push(String.fromCharCode.apply(null,bytes.subarray(i,i+8192)));
      return btoa(chunks.join(''));
    }
    function decode(encoded) {
      if (typeof encoded !== 'string' || encoded.length > MAX_BYTES*2 ||
          !encoded.length || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded))
        throw Error('Invalid SID data.');
      var binary = atob(encoded), out = new Uint8Array(binary.length);
      for (var i=0; i<binary.length; i++) out[i]=binary.charCodeAt(i);
      return out;
    }
    // TEST387: connect silent browsing to the same SID data decoder used by PLAY.
    browseSidDecode=decode;
    // TEST106: persist active playlist order, not the import draft used by SAVE LIST.
    window.ricoSaveCurrentPlaylistLocal=async function(){
      if(!customActive||loadedRankedPlaylist||!custom.length)
        throw Error('No editable playlist is loaded.');
      var title=(loadedPlaylistTitle||nameEl.value||'MY PLAYLIST').trim().slice(0,100);
      var creator=(loadedPlaylistCreator||'RICO').trim().slice(0,60);
      if(!title||!creator)throw Error('Playlist title or creator missing.');
      var version,tracks;
      if(activeReferenceTracks&&activeReferenceTracks.length===custom.length){
        version=2;
        tracks=activeReferenceTracks.map(remixCanonicalRef);
      }else{
        if(!custom.every(function(t){return t.localBytes instanceof Uint8Array;}))
          throw Error('Original SID data unavailable; cannot save locally.');
        version=1;
        tracks=custom.map(function(t){return {file:t.file||'track.sid',sidBase64:encode(t.localBytes)};});
      }
      var old=activeLocalSavedId?await dbCall('readonly',function(store){return store.get(activeLocalSavedId);}):null;
      var record={format:'ricos-sid-playlist',version:version,
        id:old?old.id:'list-'+Date.now()+'-'+Math.random().toString(36).slice(2,9),
        name:title,createdBy:creator,createdAt:(old&&old.createdAt)||new Date().toISOString(),
        updatedAt:new Date().toISOString(),tracks:tracks};
      await dbCall('readwrite',function(store){return store.put(record);});
      activeLocalSavedId=record.id;activeLocalOrderDirty=false;
      await refreshSaved();renderLivePlaylist();
      $('#ricoLiveStatus').text('Order saved locally: '+title+'. Public playlists unchanged.');
    };
    function makePlaylist() {
      var name = nameEl.value.trim();
      if (!name) throw Error('Enter a playlist name.');
      if (!importedSidEntries.length) throw Error('IMPORT SID has no files. Add SID files or select a saved local playlist.');
      // TEST221: when every imported SID has a verified HVSC or NO HVSC
      // reference, SAVE LIST stores lightweight mixed references instead of
      // duplicating SID bytes. Otherwise the original local bytes remain.
      var refs=importedSidEntries.map(function(item){
        if(item._hvscRef)return remixCanonicalRef(item._hvscRef);
        if(item._noHvscAssetId)return {sidId:item._noHvscAssetId,
          file:item._noHvscFile||noHvscFileName(item)};
        return null;
      });
      var allMatched=refs.every(function(ref){return !!ref;});
      // Cloudflare requires unique references. Keep duplicates in the local
      // import preview, but save each identical asset only once in V2 lists.
      var seen=new Set();
      var uniqueRefs=refs.filter(function(ref){
        if(!ref)return false;
        var key=remixRefKey(ref);
        if(seen.has(key))return false;
        seen.add(key);return true;
      });
      return {
        format:'ricos-sid-playlist',version:allMatched?2:1,name:name,
        createdBy:loadedPlaylistCreator||undefined,
        createdAt:new Date().toISOString(),
        tracks:allMatched?uniqueRefs:importedSidEntries.map(function(item){
          return {file:item.file||'track.sid',sidBase64:encode(item.localBytes)};
        })
      };
    }
    async function validatedEntries(data,serial) {
      if (!data || data.format !== 'ricos-sid-playlist' || data.version !== 1 ||
          typeof data.name !== 'string' || !data.name.trim() ||
          !Array.isArray(data.tracks) || !data.tracks.length || data.tracks.length > 2000)
        throw Error('Unsupported playlist JSON.');
      var entries=[],total=0,slowXP=xpLongList(data.tracks.length);
      // TEST348: V1 playlists embed SID bytes as base64. Even though ALL
      // entries must be validated before starting, decode/parse in small
      // batches on XP so the outgoing SID can continue its audio callbacks.
      for(var index=0;index<data.tracks.length;index++){
        if(serial!==playlistChangeSerial)return null;
        var track=data.tracks[index];
        if (!track || typeof track.file !== 'string' || !track.file ||
            track.file.length > 255) throw Error('Invalid track filename.');
        var bytes=decode(track.sidBase64);
        total+=bytes.length;
        if (total>MAX_BYTES) throw Error('Playlist exceeds 64 MB.');
        var entry=parseSID(bytes,{name:track.file,size:bytes.length});
        if (!entry) throw Error('Invalid SID in track ' + (index+1));
        entry.id='local-'+index;
        entries.push(entry);
        if(slowXP&&index%12===11)
          await new Promise(function(resolve){setTimeout(resolve,25);});
      }
      return entries;
    }
    async function loadPlaylist(data,startIndex,localImport,ranked) {
      // Validate first, then fade the outgoing playlist without a loading gap.
      var serial=requestPlaylistChange();
      if(xpLongList(data&&data.tracks&&data.tracks.length))
        $('#ricoLiveStatus').text('XP · PREPARING SID FILES...');
      var entries=await validatedEntries(data,serial);
      if(!entries||serial!==playlistChangeSerial)return false;
      return switchToPreparedPlaylist(serial,function(){
      if(window.RicoLftMode)window.RicoLftMode.deactivate();
      resetCsdbRankDisplay();
      resetSoftTransition(true);
      if(activeReferenceStream){activeReferenceStream.cancel();activeReferenceStream=null;}
      referenceSwitchSerial++;
      batchSelectedSids.clear();
      activeSharePlaylistId='';
      // TEST220: opening any successfully validated list requires a fresh
      // ADD + TO destination. Do not touch existing REMIX drafts.
      resetAddToDestination();
      loadedRankedPlaylist=ranked===true;
      if(localImport){importedSidEntries=entries.slice();renderImportedSidList();}
      // TEST47: preserve playlist-level scene group credits in the floating playlist.
      if(Array.isArray(data.tracks)) entries.forEach(function(entry,index){
        var track=data.tracks[index];
        if(track&&typeof track.group==='string'&&track.group.trim())
          entry.sceneGroup=track.group.trim();
      });
      activePublicPlaylist=null;activePublicCollection=null;
      activeRemixDraftId=null;activeReferenceTracks=null;activeLocalSavedId=null;
      activeLocalOrderDirty=false;activeCuratedCatalogId=null;
      embeddedHvscPaths=data.tracks.map(function(t){
        return t&&typeof t.file==='string'&&/^(?:MUSICIANS|DEMOS)\//.test(t.file)?t.file:'';
      });
      cancelPendingCommunityStartup();
      landingPlaylists = false;
      player.isPlaying=false;
      player.isPaused=false;
      // TEST348: cached row markers refer to the previous mutable custom[]
      // container. The new list may have the same track count and stream.
      largePlaylistPainted=null;largePlaylistStructureRevision++;
      custom.length=0;
      Array.prototype.push.apply(custom,entries);
      nameEl.value=data.name.slice(0,100);
      loadedPlaylistTitle=data.name.trim().slice(0,100);
      loadedPlaylistCreator=typeof data.createdBy==='string' && data.createdBy.trim()
        ? data.createdBy.trim().slice(0,100) : (typeof data.author==='string' && data.author.trim()
          ? data.author.trim().slice(0,100) : '');
      if (!customActive) activate('custom');
      else player.initFileSelection();
      loadCustomIndex(Number.isInteger(startIndex) ? startIndex : 0);
      showLivePlaylist(true);
      },entries[Number.isInteger(startIndex)?startIndex:0]);
    }

    // TEST112: first-play fast path for the large historical HVSC playlist.
    // The browser still gets bytes from the existing HVSC ZIP packs; no SID
    // files are published, duplicated, or permanently stored as new tracks.
    function createProgressiveReferenceStream(refs,unknownAuthors){
      var controller=new AbortController(),archives=new Map(),cancelled=false;
      var slots=refs.map(function(ref,i){
        return normalizeUctumiListDisplay({id:'hvsc-slot-'+i,
          name:ref.title||ref.file.split('/').pop().replace(/\.sid$/i,'').replace(/_/g,' '),
          author:ref.author||ref.artist||(unknownAuthors?'<?>':'HVSC'),released:'',file:ref.file,size:0,
          numSubtunes:1,startSubtune:1,sidFormat:'PSID',localBytes:null,
          _hvscRef:remixCanonicalRef(ref),_hvscPromise:null,
          _ricoCatalogMetadata:!!ref._ricoCatalogMetadata},ref);
      });
      function archiveFor(pack){
        if(!archives.has(pack)){
          var job=(async function(){
            var response=await fetch(hvscArchiveUrl(pack),{signal:controller.signal});
            if(!response.ok)throw Error('HVSC ZIP unavailable ('+response.status+'): '+pack);
            return JSZip.loadAsync(await response.arrayBuffer());
          })().catch(function(error){archives.delete(pack);throw error;});
          archives.set(pack,job);
        }
        return archives.get(pack);
      }
      function loadSlot(slot){
        if(slot.localBytes)return Promise.resolve(slot);
        if(slot._hvscPromise)return slot._hvscPromise;
        slot._hvscPromise=(async function(){
          if(cancelled)throw Error('Playlist loading cancelled');
          var bytes;
          if(slot._hvscRef.sidId){
            var asset=await fetch(communityWriteApi+'/sid-assets/'+slot._hvscRef.sidId,
              {signal:controller.signal,cache:'no-store'});
            if(!asset.ok)throw Error('NO HVSC SID unavailable: '+slot._hvscRef.file+' ('+asset.status+')');
            bytes=new Uint8Array(await asset.arrayBuffer());
          }else{
            var archive=await archiveFor(slot._hvscRef.pack);
            var sid=archive.file(slot._hvscRef.file);
            if(!sid)throw Error('SID not found in HVSC ZIP: '+slot._hvscRef.file);
            bytes=await sid.async('uint8array');
          }
          if(cancelled)throw Error('Playlist loading cancelled');
          var parsed=parseSID(bytes,{name:slot._hvscRef.file,size:bytes.length});
          if(!parsed)throw Error('Invalid PSID/RSID: '+slot._hvscRef.file);
          // Preserve slot identity: arrows may move entries while fetching.
          // A playback decoder must never rename catalog-complete rows.
          var catalogName=slot._ricoCatalogMetadata?slot.name:null;
          var catalogAuthor=slot._ricoCatalogMetadata?slot.author:null;
          Object.assign(slot,parsed,{id:slot.id});
          if(catalogName)slot.name=catalogName;
          if(catalogAuthor)slot.author=catalogAuthor;
          normalizeUctumiListDisplay(slot,slot._hvscRef);
          // TEST366: long-list rows are already painted. Patch only the
          // newly resolved title/artist instead of rebuilding hundreds of
          // controls or interrupting ScriptProcessor audio.
          if(!cancelled&&activeReferenceStream===stream&&customActive){
            var slotIndex=slots.indexOf(slot);
            var liveRow=slotIndex>=0?document.querySelector(
              '#ricoLivePlaylistItems .rico-live-row[data-sid-index="'+slotIndex+'"]'):null;
            if(liveRow){
              var resolvedTitle=slot.name||slot.file||'SID';
              var resolvedArtist=formatArtistCredit(slot.author||'Unknown artist');
              var titleNode=liveRow.querySelector('.rico-live-title');
              if(titleNode)titleNode.textContent=resolvedTitle+' — '+resolvedArtist;
              var songNode=liveRow.querySelector('.rico-live-song');
              if(songNode)songNode.textContent=resolvedTitle;
              var composerNode=liveRow.querySelector('.rico-live-composer');
              if(composerNode)composerNode.textContent=resolvedArtist;
              var csdbArtist=liveRow.querySelector('.rico-csdb-artist');
              if(csdbArtist)csdbArtist.textContent=resolvedArtist;
              liveRow.setAttribute('aria-label',resolvedTitle+' — '+resolvedArtist);
            }
          }
          return slot;
        })().catch(function(error){slot._hvscPromise=null;throw error;});
        return slot._hvscPromise;
      }
      function prefetch(){
        // TEST409: when two playlists are open, idle ZIP decompression
        // competes with the ScriptProcessor audio thread. An explicit
        // click still loads the chosen SID on demand through loadSlot().
        if(ricoDualWindowsVisible())return;
        // TEST122: 1,376 UNKNOWN tracks are intentionally on-demand.
        // Decompressing every tiny SID continuously in the browser and
        // re-rendering their rows can starve ScriptProcessor audio on click.
        // Only warm the nearest few tracks; clicks fetch any other song.
        if(slots.length>=1000||stream.onDemandOnly){
          (async function(){
            var failures=0;
            for(var i=1;i<Math.min(slots.length,10)&&!cancelled;i++){
              if(ricoDualWindowsVisible())return;
              if(ricoAudioNeedsHeadroom())await new Promise(function(done){
                setTimeout(done,320);
              });
              await new Promise(function(resolve){setTimeout(resolve,55);});
              if(cancelled)return;
              try{await loadSlot(slots[i]);}
              catch(error){if(!cancelled){failures++;console.warn('HVSC prefetch failed',error);}}
            }
            if(!cancelled&&activeReferenceStream===stream&&customActive)
              $('#ricoPlaylistStatus').text('HVSC ready to browse: '+slots.length+
                ' SID · additional tracks load when selected'+
                (failures?' ('+failures+' unavailable nearby)':'')+'.');
          })();
          return;
        }
        var next=1,finished=1,failures=0,ended=0;
        async function worker(){
          while(!cancelled&&next<slots.length){
            if(ricoDualWindowsVisible())return;
            if(ricoAudioNeedsHeadroom()){
              await new Promise(function(done){setTimeout(done,320);});
              if(cancelled||ricoDualWindowsVisible())return;
            }
            var slot=slots[next++];
            try{await loadSlot(slot);}
            catch(error){
              if(cancelled)return;
              slot.author='Unavailable — click to retry';
              failures++;
              console.warn('Background HVSC SID not yet available',slot.file,error);
            }
            finished++;
            if(activeReferenceStream===stream&&customActive&&finished%40===0)
              player.initFileSelection();
          }
          ended++;
          if(ended===2&&!cancelled&&activeReferenceStream===stream){
            $('#ricoPlaylistStatus').text('HVSC prepared '+finished+'/'+slots.length+
              ' SID'+(failures?' ('+failures+' unavailable)':'')+'.');
            player.initFileSelection();
          }
        }
        // Two concurrent fetch/decode workers instead of 77 sequential
        // network waits, while keeping the first SID ready for PLAY.
        worker();worker();
      }
      var stream={slots:slots,loadSlot:loadSlot,prefetch:prefetch,
        cancel:function(){cancelled=true;controller.abort();archives.clear();}};
      return stream;
    }
    // TEST387: the silent catalogue view reuses this existing metadata
    // reader; it NEVER calls the regular audio playlist commit path.
    browseReferenceStreamFactory=createProgressiveReferenceStream;
    async function loadProgressiveReferencePlaylist(data,localImport,serial,startIndex){
      var initialIndex=Number.isInteger(startIndex)&&startIndex>=0&&
        startIndex<data.tracks.length?startIndex:0;
      var stream=createProgressiveReferenceStream(data.tracks,data.name==='UNKNOWN CSDB');
      // TEST348 XP: load/verify FIRST SID before any new playback. A long
      // playlist must not trigger dozens of background ZIP decodes while
      // the first song is starting on a slow ScriptProcessor machine.
      var xpFirstOnly=xpLongList(data.tracks.length);
      if(xpFirstOnly)
        $('#ricoLiveStatus').text('XP · LOADING SELECTED SID...');
      // TOP 100 DEMOS: song metadata is already in the source manifest.
      // Load song bytes on demand without decoding the entire list at launch.
      stream.onDemandOnly=xpFirstOnly||data.name==='TOP 100 DEMOS'||
        /^TOP 100 CSDb (?:ONEFILE )?DEMOS/.test(data.name);
      try{
        await stream.loadSlot(stream.slots[initialIndex]);
      }catch(error){
        stream.cancel();
        throw error;
      }
      if(serial!==playlistChangeSerial){stream.cancel();return false;}
      if(xpFirstOnly)
        $('#ricoLiveStatus').text('XP · SELECTED SID READY · PREPARING PLAYLIST...');
      var applied=await switchToPreparedPlaylist(serial,function(){
      resetCsdbRankDisplay();
      resetSoftTransition(true);
      if(activeReferenceStream)activeReferenceStream.cancel();
      referenceSwitchSerial++;
      activeReferenceStream=stream;
      // TEST220: reset after the first SID has loaded successfully.
      batchSelectedSids.clear();activeSharePlaylistId='';
      resetAddToDestination();
      activePublicPlaylist=null;activePublicCollection=null;
      activeRemixDraftId=null;
      activeReferenceTracks=data.tracks.map(remixCanonicalRef);
      activeLocalSavedId=localImport&&typeof data.id==='string'?data.id:null;
      activeLocalOrderDirty=false;activeCuratedCatalogId=null;
      loadedRankedPlaylist=false;embeddedHvscPaths=[];
      cancelPendingCommunityStartup();
      landingPlaylists=false;
      player.isPlaying=false;player.isPaused=false;
      largePlaylistPainted=null;largePlaylistStructureRevision++;
      custom.length=0;Array.prototype.push.apply(custom,stream.slots);
      nameEl.value=data.name.slice(0,100);
      loadedPlaylistTitle=data.name.trim().slice(0,100);
      loadedPlaylistCreator=(data.createdBy||'You').slice(0,100);
      if(!customActive)activate('custom');else player.initFileSelection();
      loadCustomIndex(initialIndex);showLivePlaylist(true);
      $('#ricoLiveStatus').text(xpFirstOnly?
        'XP · SELECTED SID READY · OTHERS LOAD WHEN SELECTED':
        'Selected SID ready; the rest of HVSC loads progressively.');
      if(!xpFirstOnly)
        setTimeout(function(){if(activeReferenceStream===stream)stream.prefetch();},0);
      },stream.slots[initialIndex]);
      if(!applied)stream.cancel();
      return applied;
    }
    // TEST61: reference-only playlists resolve SID files from one immutable HVSC base.
    // Existing v1 playlists with embedded SID remain fully supported.
    async function loadStoredPlaylist(data,localImport,sourceRemoteId,startIndex) {
      // TEST375: keep SHARE's original whole-playlist loader and change
      // only which SID starts first, with a safe fallback for edited lists.
      var initialIndex=Number.isInteger(startIndex)&&startIndex>=0&&
        data&&Array.isArray(data.tracks)&&startIndex<data.tracks.length?
        startIndex:0;
      // TEST432: also filter direct SHARE, remix and reference-only load paths.
      var screened=test432ScreenPlaylist(data,initialIndex);
      data=screened.data;initialIndex=screened.index;
      // TEST177: the selected track's verified HVSC reference decides its engine.
      var serial=requestPlaylistChange();
      if (!data || data.format!=='ricos-sid-playlist') throw Error('Unsupported playlist.');
      if (data.version===1) {
        var legacyApplied=await loadPlaylist(data,initialIndex,!!localImport);
        if(legacyApplied)activeLocalSavedId=localImport&&typeof data.id==='string'?data.id:null;
        return legacyApplied;
      }
      if (data.version!==2 || !Array.isArray(data.tracks) ||
          !data.tracks.length || data.tracks.length>2000) throw Error('Invalid reference playlist.');
      if(typeof JSZip==='undefined') throw Error('SID ZIP decoder not available.');
      // TEST121: both OLD SID COLLECTION RICO and the 1376-track UNKNOWN CSDB
      // reference list must start after the first SID is ready, not after all
      // SIDs decode. Keep every other playlist on its existing stable loader.
      if((data.tracks.some(function(t){return !!t.sidId;})&&data.tracks.length>=120)||
         ((data.name==='OLD SID COLLECTION RICO'||data.name==='UNKNOWN CSDB')&&
         data.tracks.length>=200)||
         (data.name==="RICO'S BEST OF MUS"&&data.tracks.length>=80)||
         ((data.name==='TOP 100 DEMOS'||/^TOP 100 CSDb (?:ONEFILE )?DEMOS/.test(data.name))&&data.tracks.length>=1)||
         data.tracks.length>=40){
        for(var k=0;k<data.tracks.length;k++){
          var ref=data.tracks[k];
          if(!validRemixRef(ref))throw Error('Invalid catalog SID reference.');
        }
        return loadProgressiveReferencePlaylist(data,localImport,serial,initialIndex);
      }
      var packages=new Map(), output=[], bytesTotal=0;
      for(var i=0;i<data.tracks.length;i++){
        var track=data.tracks[i];
        if(!validRemixRef(track))throw Error('Invalid catalog SID reference.');
        var bytes;
        if(track.sidId){
          var assetResponse=await fetch(communityWriteApi+'/sid-assets/'+track.sidId,{cache:'no-store'});
          if(!assetResponse.ok)throw Error('NO HVSC SID unavailable ('+assetResponse.status+'): '+track.file);
          bytes=new Uint8Array(await assetResponse.arrayBuffer());
        }else{
          var archive=packages.get(track.pack);
          if(!archive){
            var response=await fetch(hvscArchiveUrl(track.pack));
            if(!response.ok)throw Error('SID pack missing ('+response.status+'): '+track.pack);
            archive=await JSZip.loadAsync(await response.arrayBuffer());
            packages.set(track.pack,archive);
          }
          var file=archive.file(track.file);
          if(!file)throw Error('SID not found in catalog: '+track.file);
          bytes=await file.async('uint8array');
        }
        bytesTotal+=bytes.length;
        if(bytesTotal>64*1024*1024) throw Error('Playlist exceeds 64 MB.');
        var entry=parseSID(bytes,{name:track.file,size:bytes.length});
        if(!entry)throw Error('Invalid SID: '+track.file);
        normalizeUctumiListDisplay(entry,track);
        // TEST224: preserve canonical HVSC identity for the SHOW / STIL panel.
        // No changes to SID bytes, playlist persistence, or playback.
        entry._hvscRef=remixCanonicalRef(track);
        output.push(entry);
      }
      // The outgoing SID keeps playing throughout ZIP download and decoding.
      // Only after all data are ready do we start the five-second fade.
      return switchToPreparedPlaylist(serial,function(){
      resetCsdbRankDisplay();
      resetSoftTransition(true);
      if(activeReferenceStream){activeReferenceStream.cancel();activeReferenceStream=null;}
      referenceSwitchSerial++;
      // TEST220: never inherit ADD + TO from another loaded playlist.
      batchSelectedSids.clear();activeSharePlaylistId='';
      resetAddToDestination();
      activePublicPlaylist=null;activePublicCollection=null;
      activeRemixDraftId=null;
      activeReferenceTracks=data.tracks.map(remixCanonicalRef);
      activeLocalSavedId=localImport&&typeof data.id==='string'?data.id:null;
      activeLocalOrderDirty=false;activeCuratedCatalogId=null;
      loadedRankedPlaylist=false;
      embeddedHvscPaths=[];
      cancelPendingCommunityStartup();
      landingPlaylists=false;
      player.isPlaying=false;player.isPaused=false;
      largePlaylistPainted=null;largePlaylistStructureRevision++;
      custom.length=0;Array.prototype.push.apply(custom,output);
      nameEl.value=data.name.slice(0,100);
      loadedPlaylistTitle=data.name.trim().slice(0,100);
      loadedPlaylistCreator=(data.createdBy||'You').slice(0,100);
      if(!customActive)activate('custom');else player.initFileSelection();
      loadCustomIndex(initialIndex);showLivePlaylist(true);
      },output[initialIndex]);
    }
    window.ricoPlayRemixDraft=async function(data){
      return loadStoredPlaylist(data);
    };
    async function refreshSaved() {
      var rows=await dbCall('readonly',function(store){return store.getAll();});
      rows.sort(function(a,b){return (b.updatedAt||'').localeCompare(a.updatedAt||'');});
      listEl.textContent='';
      var blank=document.createElement('option');
      blank.value='';blank.textContent='Saved playlists ('+rows.length+')';
      listEl.appendChild(blank);
      rows.forEach(function(item){
        var option=document.createElement('option');
        option.value=item.id;
        option.textContent=item.name+' ('+item.tracks.length+' SID)';
        listEl.appendChild(option);
      });
      listEl.value=rows.some(function(row){return row.id===currentId;}) ? currentId : '';
      if (libraryEl) {
        libraryEl.textContent='';
        if (!rows.length) {
          var empty=document.createElement('div');
          empty.textContent='No saved playlists yet. Load SID files and click SAVE LIST.';
          empty.style.padding='6px'; libraryEl.appendChild(empty);
        }
        rows.forEach(function(item){
          var btn=document.createElement('button');
          btn.type='button';
          btn.style.cssText='display:flex;flex:1;min-width:0;align-items:center;justify-content:space-between;text-align:left;background:#f2f5f6;color:#222;border:1px solid #bdc7cd;margin:0;padding:5px 7px;cursor:pointer;font-size:11px;';
          var title=document.createElement('span');
          title.textContent=item.name;
          var tracks=document.createElement('span');
          tracks.textContent=item.tracks.length+' SID  ·  PLAY';
          tracks.style.cssText='font-size:10px;color:#285d45;margin-left:8px;white-space:nowrap;';
          btn.appendChild(title);btn.appendChild(tracks);
          btn.addEventListener('click',async function(){
            try {
              currentId=item.id;
              listEl.value=item.id;
              var stored=await dbCall('readonly',function(store){return store.get(item.id);});
              if (!stored) throw Error('Playlist not found.');
              var applied=await loadStoredPlaylist(stored,true);
              if(applied===false)return;
              closeChooseAfterPlaylistPlay(applied);
              say('Loaded: '+stored.name+' ('+stored.tracks.length+' SID).');
            } catch(error){say(error.message || 'Failed to load playlist.');}
          });
          var row=document.createElement('div');
          row.style.cssText='display:flex;align-items:stretch;gap:5px;margin:3px 0;';
          var del=document.createElement('button');
          del.type='button';
          del.textContent='DELETE';
          del.title='Delete saved playlist: '+item.name;
          del.setAttribute('aria-label','Delete saved playlist '+item.name);
          del.style.cssText='flex:none;margin:0;padding:4px 8px;background:#702828;color:white;border:1px solid #b56a6a;cursor:pointer;font-size:10px;';
          del.addEventListener('click',async function(event){
            event.stopPropagation();
            if (!window.confirm('Delete saved playlist "'+item.name+'"? This cannot be undone.')) return;
            try {
              await dbCall('readwrite',function(store){return store.delete(item.id);});
              if (currentId===item.id) currentId='';
              await refreshSaved();
              say('Deleted saved playlist: '+item.name+'. Current playback was not changed.');
            } catch(error) {
              say(error.message || 'Could not delete playlist.');
              console.error('Playlist deletion failed',error);
            }
          });
          row.appendChild(btn);
          row.appendChild(del);
          libraryEl.appendChild(row);
        });
      }
      // Sync IMPORT SID saved playlists into the single Community list.
      if(typeof window.ricoRenderLocalImportedRows==='function')
        await window.ricoRenderLocalImportedRows();
      // Same COMMUNITY PLAYLISTS tab: locally saved lists are private to this browser.
      // Public catalog remains separate and unchanged.
      var localCommunity=document.getElementById('ricoLocalCommunityItems');
      if(localCommunity){
        localCommunity.textContent='';
        rows.forEach(function(item){
          var line=document.createElement('div');
          line.className='rico-community-row';
          var label=document.createElement('span');
          label.className='rico-community-label';
          var caption=document.createElement('span');
          caption.className='rico-community-description';
          caption.textContent=item.name+' — Playlist by '+(item.createdBy||'Unknown')+' · '+item.tracks.length+' SID';
          label.appendChild(caption);
          var load=document.createElement('button');
          load.type='button';load.textContent='PLAY';
          load.addEventListener('click',async function(event){
            event.stopPropagation();
            load.disabled=true;
            try{
              var stored=await dbCall('readonly',function(store){return store.get(item.id);});
              if(!stored)throw Error('Playlist not found.');
              currentId=item.id;
              var applied=await loadStoredPlaylist(stored,true);
              if(applied===false)return;
              closeChooseAfterPlaylistPlay(applied);
              say('Loaded '+stored.name+' · Playlist by '+(stored.createdBy||'Unknown')+'.');
            }catch(error){say(error.message||'Could not load playlist.');}
            finally{load.disabled=false;}
          });
          line.appendChild(label);line.appendChild(load);
          localCommunity.appendChild(line);
        });
      }
    }
    function run(id,action) {
      document.getElementById(id).addEventListener('click',function(){
        Promise.resolve().then(action).catch(function(error){
          say(error.message || 'Playlist operation failed');
          console.error('Playlist operation failed',error);
        });
      });
    }
    listEl.addEventListener('change',function(){currentId=this.value;});
    run('ricoSaveList',async function(){
      var data=makePlaylist();
      var prior=await dbCall('readonly',function(store){return store.getAll();});
      var match=prior.find(function(item){return item.name===data.name;});
      data.id=match ? match.id : 'list-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);
      data.updatedAt=new Date().toISOString();
      await dbCall('readwrite',function(store){return store.put(data);});
      currentId=data.id;
      loadedPlaylistTitle=data.name;
      activeSharePlaylistId='';
      renderLivePlaylist();
      await refreshSaved();
      say('Saved locally: '+data.name+' ('+data.tracks.length+' SID).');
    });
    run('ricoLoadList',async function(){
      if (!listEl.value) throw Error('Select a saved playlist.');
      var data=await dbCall('readonly',function(store){return store.get(listEl.value);});
      if (!data) throw Error('Playlist not found.');
      var applied=await loadStoredPlaylist(data,true);
      if(applied===false)return;
      closeChooseAfterPlaylistPlay(applied);
      say('Loaded: '+data.name+'.');
    });
    run('ricoDownloadList',function(){
      var data=makePlaylist();
      var filename=data.name.toLowerCase().replace(/[^a-z0-9_-]+/g,'-').slice(0,70) || 'playlist';
      var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
      var url=URL.createObjectURL(blob);
      var a=document.createElement('a');
      a.href=url;a.download=filename+'.json';
      document.body.appendChild(a);
      a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url);},1000);
      say('JSON downloaded: '+data.name+'.');
    });
    run('ricoImportList',function(){fileEl.click();});
    fileEl.addEventListener('change',async function(){
      var file=this.files && this.files[0];
      this.value='';
      if (!file) return;
      try {
        if (file.size > MAX_BYTES*2) throw Error('JSON file is too large.');
        var data=JSON.parse(await file.text());
        var applied=await loadPlaylist(data,undefined,true);
        if(applied===false)return;
        closeChooseAfterPlaylistPlay(applied);
        say('Imported '+data.name+' ('+data.tracks.length+' SID). Use SAVE LIST to keep it locally.');
      } catch(error) {
        say(error.message || 'Invalid JSON playlist.');
        console.error('JSON import failed',error);
      }
    });
    // Closed beta community catalog: read-only and hosted on the same Pages origin.
    var communityTab=document.getElementById('ricoCommunityTab');
    var communityPanel=document.getElementById('ricoCommunityPanel');
    var communityItems=document.getElementById('ricoCommunityItems');
    var communityOrderSave=document.getElementById('ricoCommunityOrderSave');
    var communityOrderStatus=document.getElementById('ricoCommunityOrderStatus');
    var COMMUNITY_ORDER_STORAGE_KEY='rico-community-catalog-order-v1';
    // TEST368: fixed Community positions, keyed by permanent public playlist ID.
    // D1 handles authenticated order writes; this browser remembers the anchors.
    var COMMUNITY_PIN_STORAGE_KEY='rico-community-fixed-slots-v1';
    function readCommunityPins(){
      try{
        var input=JSON.parse(localStorage.getItem(COMMUNITY_PIN_STORAGE_KEY)||'{}');
        if(!input||typeof input!=='object'||Array.isArray(input))return Object.create(null);
        var pins=Object.create(null);
        Object.keys(input).forEach(function(key){
          if((key.indexOf('remote:')===0||key.indexOf('static:')===0)&&
             key.length<180&&Number.isSafeInteger(input[key])&&
             input[key]>=0&&input[key]<1000)pins[key]=input[key];
        });
        return pins;
      }catch(error){return Object.create(null);}
    }
    var communityPins=readCommunityPins();
    function isCommunityPinned(key){
      return Object.prototype.hasOwnProperty.call(communityPins,key);
    }
    function pinSlots(items,keyOf){
      if(!items.length)return items;
      var placed=new Array(items.length),remaining=[],taken=new Set();
      items.forEach(function(item){
        var key=keyOf(item),at=communityPins[key];
        if(isCommunityPinned(key)&&at<items.length&&!taken.has(at)){
          placed[at]=item;taken.add(at);
        }else remaining.push(item);
      });
      var next=0;
      return Array.from({length:items.length},function(_,index){
        return placed[index]===undefined?remaining[next++]:placed[index];
      });
    }
    function pinPublicKeys(ids){
      return pinSlots(ids,function(key){return key;});
    }
    function saveCommunityPins(){
      localStorage.setItem(COMMUNITY_PIN_STORAGE_KEY,JSON.stringify(communityPins));
    }
    var communityDraftOrder=null;
    var communityServerOrder=null;
    var communityServerRevision=null;
    var communityPublicOrderDirty=false;
    // TEST430: pinned rows are movable WITHIN the pinned slots, while their
    // positions remain protected from automatic new-playlist promotion.
    // Changes are committed only after public D1 SAVE is verified.
    var communityPinnedOrderDirty=false;
    function rememberVerifiedPinnedPositions(){
      allCommunityOrderRows().forEach(function(row,index){
        var id=row.dataset.communityOrderKey;
        if(isCommunityPinned(id))communityPins[id]=index;
      });
      saveCommunityPins();
    }
    // TEST246: the latest verified public CREATE or EDIT/REPUBLISH goes first.
    // Use D1 /catalog-order with its revision guard; never reorder for PLAY,
    // private drafts, rejected writes or unverifiable publications.
    async function promoteAuthorizedCommunityEdit(remoteId,betaKey){
      if(typeof remoteId!=='string'||!/^[a-z0-9-]{12,48}$/i.test(remoteId)||
         typeof betaKey!=='string'||!betaKey)
        throw Error('Missing approved community edit');
      var moving='remote:'+remoteId;
      for(var attempt=0;attempt<4;attempt++){
        // Always read the latest global order, not the editor's old browser view.
        var read=await fetch(communityWriteApi+'/catalog-order',{cache:'no-store'});
        if(!read.ok)throw Error('Shared catalog order unavailable ('+read.status+')');
        var state=await read.json();
        if(!state||state.format!=='ricos-community-catalog-order'||state.version!==1||
           !Array.isArray(state.order)||!Number.isSafeInteger(state.revision))
          throw Error('Invalid shared catalog order');
        // A published/edited list takes the first free slot, never a pinned one.
        var order=isCommunityPinned(moving)?state.order.slice():
          [moving].concat(state.order.filter(function(id){return id!==moving;}));
        order=pinPublicKeys(order);
        if(order.length>550)throw Error('Shared catalog order exceeds server limit');
        // Already first after a successful edit: no need for a redundant write.
        if(state.order.length===order.length&&
           state.order.every(function(id,i){return id===order[i];})){
          communityServerOrder=order;
          communityServerRevision=state.revision;
          communityDraftOrder=null;
          communityPublicOrderDirty=false;
          return true;
        }
        var write=await fetch(communityWriteApi+'/catalog-order',{
          method:'PUT',
          headers:{'Content-Type':'application/json','X-Beta-Key':betaKey},
          body:JSON.stringify({order:order,expectedRevision:state.revision})
        });
        // Another editor may have changed the global order while we worked.
        // Retry against their newest revision; never overwrite it blindly.
        if(write.status===409)continue;
        var receipt=await write.json().catch(function(){return {};});
        if(!write.ok||receipt.saved!==true||!Number.isSafeInteger(receipt.revision))
          throw Error(receipt.error||'Shared catalog reorder not confirmed');
        var verify=await fetch(communityWriteApi+'/catalog-order?verify='+Date.now(),
          {cache:'no-store'});
        if(!verify.ok)throw Error('Cannot verify shared catalog order');
        var latest=await verify.json();
        if(!latest||!Array.isArray(latest.order)||
           latest.order.length!==order.length||
           !order.every(function(id,i){return latest.order[i]===id;})||
           !Number.isSafeInteger(latest.revision))
          throw Error('Another edit changed the shared order during verification');
        communityServerOrder=latest.order;
        communityServerRevision=latest.revision;
        communityDraftOrder=null;
        communityPublicOrderDirty=false;
        return true;
      }
      throw Error('Another editor changed the order repeatedly');
    }
    // Called only AFTER the Worker confirmed the authorized edit.
    // Song-edit PUTs are also re-read before promotion; metadata PATCHes
    // use the Worker's confirmed success. The beta key stays transient:
    // never put it in storage, draft state, playlist data or a URL.
    window.ricoPromoteEditedCommunityPlaylist=async function(remoteId,betaKey){
      try{return await promoteAuthorizedCommunityEdit(remoteId,betaKey);}
      catch(error){
        console.warn('Playlist edit saved, but Community reorder is pending:',error);
        if(communityOrderStatus)
          communityOrderStatus.textContent='Edit saved · order pending';
        return false;
      }
    };
    // A newly published D1 playlist uses the identical shared ordering
    // protocol as an authorized REPUBLISH. Never request the beta key twice.
    window.ricoPromoteNewCommunityPlaylist=async function(remoteId,betaKey){
      try{return await promoteAuthorizedCommunityEdit(remoteId,betaKey);}
      catch(error){
        console.warn('Playlist published, but first position is pending:',error);
        if(communityOrderStatus)
          communityOrderStatus.textContent='Published · order pending';
        return false;
      }
    };
    // TEST159: the shared catalog order lives in D1, not just this browser.
    // TEST02 - COMMUNITY OFFLINE AUTO SYNC
var ricoOfflineSyncRunning=false;
var ricoOfflineSyncPending=null;

function ricoOfflineSnapshotKey(){
  return new URL(
    'community-offline/snapshot-v2.json',
    document.baseURI
  ).href;
}

async function ricoReadOfflineSnapshot(){
  try{
    var cache=await caches.open('spotysid-community-v2');
    var result=await cache.match(ricoOfflineSnapshotKey());
    return result?await result.json():null;
  }catch(error){
    return null;
  }
}

async function ricoSyncGet(url){
  var controller=new AbortController();
  var timer=setTimeout(function(){
    controller.abort();
  },15000);
  try{
    var response=await fetch(url,{
      cache:'no-store',
      signal:controller.signal
    });
    if(!response.ok)
      throw Error('HTTP '+response.status);
    return await response.json();
  }finally{
    clearTimeout(timer);
  }
}

async function ricoSaveCommunitySnapshot(catalog,base){
  if(!catalog ||
     catalog.format!=='ricos-community-catalog' ||
     catalog.version!==1 ||
     !Array.isArray(catalog.playlists))
    throw Error('Invalid Community catalog');

  var files=Object.create(null);
  files['catalog.json']=catalog;

  for(var i=0;i<catalog.playlists.length;i+=3){
    await Promise.all(
      catalog.playlists.slice(i,i+3).map(async function(p){
        if(!/^[a-z0-9-]{12,48}$/i.test(p.id))
          throw Error('Invalid playlist ID');

        var data=await ricoSyncGet(
          base+'/playlists/'+encodeURIComponent(p.id)
        );

        if(!data || !Array.isArray(data.tracks) ||
           data.tracks.length!==Number(p.tracks))
          throw Error('Incomplete playlist: '+p.title);

        files['playlists/'+p.id+'.json']=data;
      })
    );
  }

  var order=await ricoSyncGet(base+'/catalog-order');

  if(!order ||
     order.format!=='ricos-community-catalog-order' ||
     order.version!==1 ||
     !Array.isArray(order.order) ||
     !Number.isSafeInteger(order.revision))
    throw Error('Invalid catalog order');

  files['catalog-order.json']=order;

  var latest=await ricoSyncGet(base+'/playlists');
  if(JSON.stringify(latest)!==JSON.stringify(catalog))
    throw Error('Catalog changed during sync');

  var snapshot={
    savedAt:new Date().toISOString(),
    count:catalog.playlists.length,
    files:files
  };

  var cache=await caches.open('spotysid-community-v2');

  await cache.put(
    ricoOfflineSnapshotKey(),
    new Response(JSON.stringify(snapshot),{
      headers:{'Content-Type':'application/json'}
    })
  );

  console.info(
    'COMMUNITY AUTO SYNC PASS',
    snapshot.count+' playlists',
    snapshot.savedAt
  );
}

async function ricoQueueCommunitySync(catalog,base){
  ricoOfflineSyncPending={catalog:catalog,base:base};
  if(ricoOfflineSyncRunning)return;

  ricoOfflineSyncRunning=true;

  try{
    while(ricoOfflineSyncPending){
      var next=ricoOfflineSyncPending;
      ricoOfflineSyncPending=null;

      try{
        await ricoSaveCommunitySnapshot(
          next.catalog,next.base
        );
      }catch(error){
        console.warn(
          'Community sync deferred. Previous backup kept.',
          error
        );
      }
    }
  }finally{
    ricoOfflineSyncRunning=false;
  }
}

window.ricoCommunityOfflineStatus=async function(){
  var snapshot=await ricoReadOfflineSnapshot();
  return snapshot?{
    playlists:snapshot.count,
    lastSync:snapshot.savedAt
  }:'Using bundled offline backup';
};

window.addEventListener('online',function(){
  var base='https://ricos-sid-community.serigrafiamdp.workers.dev';
  ricoSyncGet(base+'/playlists').then(function(catalog){
    return ricoQueueCommunitySync(catalog,base);
  }).catch(function(error){
    console.warn('Community reconnect sync deferred',error);
  });
});

async function ricoCommunityOfflineFetch(url, localFile) {
  if(navigator.onLine!==false){
    var controller=new AbortController();
    var timer=setTimeout(function(){
      controller.abort();
    },5000);

    try{
      var response=await fetch(url,{
        cache:'no-store',
        signal:controller.signal
      });

      if(response.ok && localFile==='catalog.json'){
        response.clone().json().then(function(catalog){
          return ricoQueueCommunitySync(
            catalog,url.replace(/\/playlists$/,'')
          );
        }).catch(function(error){
          console.warn('Community sync deferred',error);
        });
      }

      if(response.ok || response.status<500)
        return response;

    }catch(error){
      console.warn('Community online unavailable',error);
    }finally{
      clearTimeout(timer);
    }
  }

  var snapshot=await ricoReadOfflineSnapshot();

  if(snapshot && snapshot.files){
    if(!Object.prototype.hasOwnProperty.call(
      snapshot.files,localFile
    )){
      return new Response('Playlist unavailable',{
        status:404
      });
    }

    var cached=new Response(
      JSON.stringify(snapshot.files[localFile]),{
        headers:{'Content-Type':'application/json'}
      }
    );

    cached.ricoOfflineSnapshot=true;
    console.info('COMMUNITY AUTO CACHE:',localFile);
    return cached;
  }

  var local=await fetch(
    'community-offline/'+localFile,{
      cache:'no-store'
    }
  );

  local.ricoOfflineSnapshot=true;
  return local;
}

async function readCommunityServerOrder(){
      try{
        var response=await ricoCommunityOfflineFetch(communityWriteApi+'/catalog-order','catalog-order.json');
        if(!response.ok)throw Error('Catalog order endpoint unavailable ('+response.status+').');
        var data=await response.json();
        if(!data||data.format!=='ricos-community-catalog-order'||data.version!==1||
           !Array.isArray(data.order)||!Number.isSafeInteger(data.revision))
          throw Error('Unexpected catalog order response.');
        communityServerOrder=data.order;
        communityServerRevision=response.ricoOfflineSnapshot?null:data.revision;
      }catch(error){
        communityServerOrder=null;
        communityServerRevision=null;
        console.warn('Shared community playlist order not available yet',error);
      }
    }
    function communityItemOrderKey(item){
      return item.remoteId?'remote:'+item.remoteId:'static:'+item.file;
    }
    function readSavedCommunityOrder(){
      try{
        var stored=JSON.parse(localStorage.getItem(COMMUNITY_ORDER_STORAGE_KEY)||'[]');
        return Array.isArray(stored)?stored.filter(function(key){return typeof key==='string'&&key.length<180;}).slice(0,1000):[];
      }catch(error){return [];}
    }
    function sortCommunityPlaylists(playlists){
      var ids=communityDraftOrder!==null?communityDraftOrder:
        (communityServerOrder&&communityServerOrder.length?communityServerOrder:readSavedCommunityOrder());
      if(!ids.length)return pinSlots(playlists,communityItemOrderKey);
      var positions=Object.create(null);
      ids.forEach(function(key,index){if(positions[key]===undefined)positions[key]=index;});
      var sorted=playlists.map(function(item,index){return {item:item,index:index};}).sort(function(a,b){
        var aPos=positions[communityItemOrderKey(a.item)],bPos=positions[communityItemOrderKey(b.item)];
        if(aPos!==undefined&&bPos!==undefined)return aPos-bPos;
        if(aPos!==undefined)return -1;
        if(bPos!==undefined)return 1;
        return a.index-b.index;
      }).map(function(entry){return entry.item;});
      return pinSlots(sorted,communityItemOrderKey);
    }
    function catalogOrderRows(){
      return Array.prototype.slice.call(communityItems.querySelectorAll('.rico-community-catalog-row'));
    }
    // TEST160: Include local imported and unpublished draft rows in visible order.
    // Only published/static catalog rows may be sent to the D1 public ordering API.
    function allCommunityOrderRows(){
      return Array.prototype.slice.call(
        communityItems.querySelectorAll('.rico-community-row[data-community-order-key]')
      );
    }
    function isPublicCommunityKey(key){
      return typeof key==='string'&&
        (key.indexOf('remote:')===0||key.indexOf('static:')===0);
    }
    function updateCatalogArrows(){
      var rows=allCommunityOrderRows();
      var pinnedRows=rows.filter(function(row){
        return isCommunityPinned(row.dataset.communityOrderKey);
      });
      var freeRows=rows.filter(function(row){
        return !isCommunityPinned(row.dataset.communityOrderKey);
      });
      rows.forEach(function(row){
        var up=row.querySelector('.rico-community-up');
        var down=row.querySelector('.rico-community-down');
        var pinned=isCommunityPinned(row.dataset.communityOrderKey);
        // TEST430: a fixed row moves only to another fixed slot; a free
        // row moves only to another free slot. No pin needs to be removed.
        var group=pinned?pinnedRows:freeRows,index=group.indexOf(row);
        if(up)up.disabled=index<=0;
        if(down)down.disabled=index<0||index===group.length-1;
        var button=row.querySelector('.rico-community-pin');
        if(button){
          button.classList.toggle('rico-pin-on',pinned);
          button.setAttribute('aria-pressed',pinned?'true':'false');
          button.setAttribute('aria-label',(pinned?'Unpin ':'Pin ')+
            (row.dataset.communityTitle||'playlist')+' position');
          button.title=pinned?'Unpin position':'Pin this playlist position (beta key)';
        }
      });
    }
    // Restore anchors after server promotions or a newly created list.
    // All non-pinned rows may move; existing pinned DOM slots remain fixed.
    function restorePinnedCommunityPositions(){
      var rows=allCommunityOrderRows();
      if(!rows.length)return;
      var anchored=pinSlots(rows,function(row){return row.dataset.communityOrderKey;});
      if(anchored.some(function(row,i){return row!==rows[i]}))
        anchored.forEach(function(row){communityItems.appendChild(row);});
      updateCatalogArrows();
    }
    async function toggleCommunityPin(row){
      if(communityPublicOrderDirty){
        if(communityOrderStatus)communityOrderStatus.textContent='SAVE the changed order first';
        say('Save the current Community order before changing a pin.');
        return;
      }
      var keyId=row.dataset.communityOrderKey;
      if(!isPublicCommunityKey(keyId))return;
      var oldPin=isCommunityPinned(keyId);
      var rowPos=allCommunityOrderRows().indexOf(row);
      if(rowPos<0)return;
      var key=await askBetaKeyDialog('PIN');
      if(!key)return;
      var pinButton=row.querySelector('.rico-community-pin');
      if(pinButton)pinButton.disabled=true;
      if(communityOrderStatus)communityOrderStatus.textContent='Checking beta key...';
      try{
        // A pin is authorized through the same D1 beta-protected endpoint as
        // SAVE. Never accept the key locally without an acknowledged write.
        var read=await fetch(communityWriteApi+'/catalog-order',{cache:'no-store'});
        if(!read.ok)throw Error('Shared Community order unavailable');
        var state=await read.json();
        if(!state||state.format!=='ricos-community-catalog-order'||
           state.version!==1||!Number.isSafeInteger(state.revision)||
           !Array.isArray(state.order))throw Error('Invalid shared Community order');
        var ids=catalogOrderRows().map(function(node){return node.dataset.communityOrderKey;});
        if(!ids.length)throw Error('No published playlists');
        var write=await fetch(communityWriteApi+'/catalog-order',{
          method:'PUT',headers:{'Content-Type':'application/json','X-Beta-Key':key},
          body:JSON.stringify({order:ids,expectedRevision:state.revision})
        });
        var receipt=await write.json().catch(function(){return {};});
        if(!write.ok||receipt.saved!==true||!Number.isSafeInteger(receipt.revision))
          throw Error(receipt.error||'Beta key rejected or shared order not saved');
        var verify=await fetch(communityWriteApi+'/catalog-order?pin='+Date.now(),
          {cache:'no-store'});
        if(!verify.ok)throw Error('Could not verify Community order');
        var current=await verify.json();
        if(!current||!Array.isArray(current.order)||
           current.order.length!==ids.length||
           !ids.every(function(id,i){return current.order[i]===id;}))
          throw Error('Community order changed during verification');
        if(oldPin)delete communityPins[keyId];
        else communityPins[keyId]=rowPos;
        saveCommunityPins();
        communityServerOrder=current.order.slice();
        communityServerRevision=current.revision;
        communityDraftOrder=null;communityPublicOrderDirty=false;
        updateCatalogArrows();
        if(communityOrderStatus)
          communityOrderStatus.textContent=(oldPin?'Unpinned':'Pinned #'+(rowPos+1))+' · this browser';
        say((oldPin?'Position released: ':'Position fixed: ')+
          (row.dataset.communityTitle||'playlist')+
          '. Beta key verified. Fixed slots are remembered in this browser.');
      }catch(error){
        if(communityOrderStatus)communityOrderStatus.textContent='PIN not saved';
        say('PIN: '+error.message);
      }finally{if(pinButton)pinButton.disabled=false;}
    }
    function appendCommunityPin(row,item){
      var pin=document.createElement('button');
      pin.type='button';
      pin.className='rico-community-pin';
      var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 20 20');
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('focusable','false');
      var outline=document.createElementNS('http://www.w3.org/2000/svg','path');
      outline.setAttribute('d','M6 2h8l-1.6 5.2 3 3V12H4.6v-1.8l3-3z M10 12v6');
      svg.appendChild(outline);pin.appendChild(svg);
      row.dataset.communityTitle=item.title;
      pin.addEventListener('click',function(event){
        event.preventDefault();event.stopPropagation();
        if(!pin.disabled)void toggleCommunityPin(row);
      });
      row.appendChild(pin);
    }
    function addPrivateCommunityArrows(row,key){
      row.dataset.communityOrderKey=key;
      var controls=document.createElement('span');
      controls.className='rico-community-order-controls';
      var up=document.createElement('button');
      up.type='button';up.className='rico-community-up';up.textContent='↑';
      var down=document.createElement('button');
      down.type='button';down.className='rico-community-down';down.textContent='↓';
      bindReorderArrows($(up),-1,function(step){moveCommunityRow(row,step);});
      bindReorderArrows($(down),1,function(step){moveCommunityRow(row,step);});
      controls.appendChild(up);controls.appendChild(down);
      // Use the exact same layout as published Community playlists.
      row.insertBefore(controls,row.querySelector('button'));
    }
    function restorePrivateCommunityPositions(){
      var stored=communityDraftOrder===null?readSavedCommunityOrder():communityDraftOrder;
      if(!stored||!stored.some(function(k){return !isPublicCommunityKey(k);}))return;
      var rows=allCommunityOrderRows();
      if(!rows.length)return;
      var publicQueue=rows.filter(function(row){
        return isPublicCommunityKey(row.dataset.communityOrderKey);
      });
      var privateRows=rows.filter(function(row){
        return !isPublicCommunityKey(row.dataset.communityOrderKey);
      });
      var privateByKey=new Map(privateRows.map(function(row){
        return [row.dataset.communityOrderKey,row];
      }));
      var ordered=[],used=new Set(),nextPublic=0;
      stored.forEach(function(key){
        var row=null;
        if(isPublicCommunityKey(key)){
          row=publicQueue[nextPublic++]||null;
        }else{
          row=privateByKey.get(key)||null;
        }
        if(row&&!used.has(row)){ordered.push(row);used.add(row);}
      });
      rows.forEach(function(row){if(!used.has(row))ordered.push(row);});
      ordered.forEach(function(row){communityItems.appendChild(row);});
      updateCatalogArrows();
    }
    function moveCommunityRow(row,step){
      var rows=allCommunityOrderRows(),from=rows.indexOf(row);
      if(from<0)return;
      var pinned=isCommunityPinned(row.dataset.communityOrderKey);
      // TEST430: both sets reorder independently. Fixed slots never
      // become free and are never displaced by a manual arrow move.
      var group=rows.filter(function(entry){
        return isCommunityPinned(entry.dataset.communityOrderKey)===pinned;
      });
      var index=group.indexOf(row);
      var target=Math.max(0,Math.min(group.length-1,index+step));
      if(target===index)return;
      var reordered;
      if(pinned){
        // Move ONE pinned playlist through the other pinned positions.
        // All non-pinned rows retain exactly the same visible slots.
        group.splice(index,1);
        group.splice(target,0,row);
        var fixedIndex=0;
        reordered=rows.map(function(entry){
          return isCommunityPinned(entry.dataset.communityOrderKey)?
            group[fixedIndex++]:entry;
        });
      }else{
        group.splice(index,1);
        group.splice(target,0,row);
        var freeIndex=0;
        reordered=rows.map(function(entry){
          return isCommunityPinned(entry.dataset.communityOrderKey)?
            entry:group[freeIndex++];
        });
      }
      communityNewestDraftId='';
      var previousPublic=catalogOrderRows().map(function(entry){
        return entry.dataset.communityOrderKey;
      }).join('\n');
      cancelStartupPlaylist();
      reordered.forEach(function(entry){communityItems.appendChild(entry);});
      communityDraftOrder=allCommunityOrderRows().map(function(entry){
        return entry.dataset.communityOrderKey;
      });
      if(previousPublic!==catalogOrderRows().map(function(entry){
        return entry.dataset.communityOrderKey;
      }).join('\n'))communityPublicOrderDirty=true;
      if(pinned)communityPinnedOrderDirty=true;
      updateCatalogArrows();
      if(communityOrderStatus)
        communityOrderStatus.textContent=pinned?'Fixed order unsaved · SAVE':'Unsaved';
    }
    if(communityOrderSave)communityOrderSave.addEventListener('click',async function(event){
      event.preventDefault();event.stopPropagation();
      var rows=allCommunityOrderRows();
      if(!rows.length){say('No community playlists to reorder.');return;}
      var allIds=rows.map(function(row){return row.dataset.communityOrderKey;});
      var ids=catalogOrderRows().map(function(row){return row.dataset.communityOrderKey;});
      // Local copies and unpublished drafts stay private. They can be reordered
      // and remembered without the public publishing key.
      if(!communityPublicOrderDirty){
        try{
          localStorage.setItem(COMMUNITY_ORDER_STORAGE_KEY,JSON.stringify(allIds));
          communityDraftOrder=null;
          if(communityOrderStatus)communityOrderStatus.textContent='Saved here';
          say('Local Community playlist positions saved in this browser.');
        }catch(error){
          if(communityOrderStatus)communityOrderStatus.textContent='Not saved';
          say('Community order SAVE: '+error.message);
        }
        return;
      }
      if(communityServerRevision===null){
        // Do NOT silently save a reordered pinned group locally: the editor
        // explicitly expects SAVE + beta key to publish that change to D1.
        if(communityPinnedOrderDirty){
          if(communityOrderStatus)communityOrderStatus.textContent='D1 unavailable · pinned order unsaved';
          say('The pinned order needs the Community Worker. No public change made.');
          return;
        }
        // Offline/old Worker: retain the browser-only fallback explicitly.
        try{
          localStorage.setItem(COMMUNITY_ORDER_STORAGE_KEY,JSON.stringify(allIds));
          communityDraftOrder=null;
          communityPublicOrderDirty=false;
          if(communityOrderStatus)communityOrderStatus.textContent='Saved here only';
          say('Order saved in this browser only. Public SAVE requires the Community Worker.');
        }catch(error){
          if(communityOrderStatus)communityOrderStatus.textContent='Not saved';
          say('Local order save failed: '+error.message);
        }
        return;
      }
      var key=await askBetaKeyDialog('SAVE');
      if(!key)return;
      communityOrderSave.disabled=true;
      if(communityOrderStatus)communityOrderStatus.textContent='Saving...';
      try{
        var write=await fetch(communityWriteApi+'/catalog-order',{
          method:'PUT',headers:{'Content-Type':'application/json','X-Beta-Key':key},
          body:JSON.stringify({order:ids,expectedRevision:communityServerRevision})
        });
        var receipt=await write.json().catch(function(){return {};});
        if(!write.ok)throw Error(receipt.error||('Public SAVE rejected ('+write.status+').'));
        if(!receipt.saved||!Number.isSafeInteger(receipt.revision))
          throw Error('Server did not confirm the published order.');
        var verification=await fetch(communityWriteApi+'/catalog-order?check='+Date.now(),{cache:'no-store'});
        if(!verification.ok)throw Error('Could not verify the saved order. Reload before retrying.');
        var latest=await verification.json();
        if(!Array.isArray(latest.order)||latest.order.length!==ids.length||
           !ids.every(function(id,i){return latest.order[i]===id;}))
          throw Error('Published order differs from the requested order. Reload before retrying.');
        communityServerOrder=ids.slice();
        communityServerRevision=latest.revision;
        // Update local pin anchors ONLY after D1 confirms the new public
        // ordering. Future CREATE/REPUBLISH keeps these positions protected.
        if(communityPinnedOrderDirty)rememberVerifiedPinnedPositions();
        communityPublicOrderDirty=false;
        communityPinnedOrderDirty=false;
        communityDraftOrder=null;
        try{
          if(allIds.some(function(id){return !isPublicCommunityKey(id);}))
            localStorage.setItem(COMMUNITY_ORDER_STORAGE_KEY,JSON.stringify(allIds));
          else localStorage.removeItem(COMMUNITY_ORDER_STORAGE_KEY);
        }catch(ignore){}
        if(communityOrderStatus)communityOrderStatus.textContent='Saved for everyone';
        say('Published Community order verified. Local draft positions remain private.');
      }catch(error){
        if(communityOrderStatus)communityOrderStatus.textContent='Not saved';
        say('Community order SAVE: '+error.message);
        // Leave moved rows visible; do not publish a partial or stale order.
      }finally{communityOrderSave.disabled=false;}
    });
    var localPanel=document.getElementById('sidListHolder');
    var hvscPanel=document.getElementById('ricoHvscPanel');
    var libraryPanel=document.getElementById('ricoLibraryPanel');
    var hvscItems=document.getElementById('ricoHvscItems');
    var hvscStatus=document.getElementById('ricoHvscStatus');
    var hvscLoad=document.getElementById('ricoHvscLoad');
    var hvscData=null;
    var hvscEntries=null;
    var hvscPending=null;
    var ricoRankCache={};
    var ricoRankEntries={};
    var ricoRankWaiting={};
    var ricoCurrentRank="hvsc";
    var ricoRankConfig={
      hvsc:{file:"community/playlists/hvsc-top-100-2000.json",title:"TOP 100 HVSC GAMES",description:"Historical HVSC community ranking (2000)."},
      demos:{file:"community/curation/csdb-demo-ranking-2026-11.json",sidFile:"community/playlists/csdb-top-100-demos.json",title:"TOP 100 CSDb DEMOS",description:"100 C64 demos from the CSDb rating list.",sourceUrl:"https://csdb.dk/toplist.php?type=release&subtype=%281%29"},
      onefile:{file:"community/curation/csdb-onefile-ranking-2026-11.json",sidFile:"community/playlists/csdb-top-100-onefile.json",title:"TOP 100 CSDb ONEFILE DEMOS",description:"100 one-file demos ranked separately by CSDb.",sourceUrl:"https://csdb.dk/toplist.php?type=release&subtype=%282%29"},
      groups:{file:"community/curation/csdb-groups-ranking-2026-11.json",sidFile:"community/playlists/csdb-top-100-groups.json",title:"TOP 100 CSDb GROUPS",description:"CSDb rating of groups, not a musicians ranking.",sourceUrl:"https://csdb.dk/toplist.php?type=group"},
      musicians:{file:"community/playlists/csdb-top-100-musicians.json",title:"TOP MUSICIANS",description:"100 selected SID musicians from the CSDb scene."}
    };
    var communityActive=false;
    var startupPlaylistPending=false; // TEST161: never start a playlist on page load.
    var startupPlaylistTimer=null;
    var selectedCommunityId='';
    var communityRequestNumber=0;
    // TEST244: a share URL selects exactly one public playlist on first load.
    // Normal home page startup remains idle (TEST161).
    var sharedRequestId=(function(){
      try{
        var value=new URLSearchParams(window.location.search).get('playlist')||'';
        return /^[a-z0-9-]{1,80}$/i.test(value)?value:'';
      }catch(error){return '';}
    })();
    // 1-based track number in deep links, validated and bounded to 2000.
    // Normal SHARE links (no track parameter) still start at SID #1.
    var sharedStartIndex=(function(){
      if(!sharedRequestId)return 0;
      try{
        var value=new URLSearchParams(window.location.search).get('track')||'';
        if(!/^[1-9][0-9]{0,3}$/.test(value))return 0;
        var number=Number(value);
        return number<=2000?number-1:0;
      }catch(error){return 0;}
    })();
    // TEST390: only explicitly shared Karaoke songs start in Karaoke view.
    // Ordinary playlist/track shares without karaoke=1 are unchanged.
    var sharedKaraokeRequested=(function(){
      if(!sharedRequestId)return false;
      try{
        var query=new URLSearchParams(window.location.search);
        var n=query.get('track')||'';
        return query.get('karaoke')==='1'&&
          /^[1-9][0-9]{0,3}$/.test(n)&&Number(n)<=2000;
      }catch(error){return false;}
    })();
    var sharedRequestAttempted=false;
    var sharedAudioGesturePending=false;
    // Some browsers suspend Web Audio until the visitor clicks PLAY. Resume
    // rather than forwarding that first click to the old pause toggle.
    var sharedPlayButton=document.getElementById('playButton');
    if(sharedPlayButton)sharedPlayButton.addEventListener('click',function(event){
      if(!sharedAudioGesturePending)return;
      var audio=player.audioContext;
      if(!audio||audio.state!=='suspended'){sharedAudioGesturePending=false;return;}
      sharedAudioGesturePending=false;
      event.preventDefault();event.stopImmediatePropagation();
      Promise.resolve(audio.resume()).then(function(){
        $('#playButton').text(player.isPlaying?'Pause':'Play');
        $('#ricoLiveStatus').text('Audio enabled for shared playlist.');
      }).catch(function(error){
        sharedAudioGesturePending=true;
        $('#ricoLiveStatus').text('Audio blocked: '+error.message+' · Click PLAY again.');
      });
    },true);
    // TEST341 — In OSC with no SID chosen, bottom PLAY (or ENTER via the
    // keyboard module) plays track #1 of the FIRST visible COMMUNITY playlist.
    // Reuse that row's existing PLAY callback; never play the legacy GAMES list.
    // TEST161 remains intact: absolutely no auto-start on page load.
    var firstCommunityPlayPending=false;
    var firstCommunityPlayObserver=null;
    function canStartFirstCommunity(){
      var tile=document.getElementById('ricoTileArtworkOverlay');
      return landingPlaylists&&player.sidListIndex===false&&
        !player.isPlaying&&!player.autoLoading&&!transitionBusy&&
        !sharedRequestId&&!liveVisible&&
        !(player.dialogManager&&player.dialogManager.dialogShown)&&
        !(tile&&!tile.hidden);
    }
    function clearPendingFirstCommunity(){
      firstCommunityPlayPending=false;
      if(firstCommunityPlayObserver){
        firstCommunityPlayObserver.disconnect();
        firstCommunityPlayObserver=null;
      }
    }
    function tryFirstCommunityPlay(){
      if(!firstCommunityPlayPending)return false;
      if(!canStartFirstCommunity()){clearPendingFirstCommunity();return false;}
      var rows=communityItems.querySelectorAll('.rico-community-row');
      for(var i=0;i<rows.length;i++){
        var buttons=rows[i].querySelectorAll('button');
        for(var j=0;j<buttons.length;j++){
          if(buttons[j].textContent.trim().toUpperCase()!=='PLAY')continue;
          if(buttons[j].disabled)break; // Skip empty, non-playable drafts.
          var play=buttons[j];
          clearPendingFirstCommunity(); // One explicit gesture, one load.
          play.click();
          return true;
        }
      }
      return false;
    }
    window.ricoStartFirstCommunityIfIdle=function(){
      if(!canStartFirstCommunity())return false;
      if(firstCommunityPlayPending)return true;
      firstCommunityPlayPending=true;
      if(!tryFirstCommunityPlay()){
        $('#ricoLiveStatus').text('Loading the first COMMUNITY playlist...');
        firstCommunityPlayObserver=new MutationObserver(function(){
          if(communityItems.textContent.indexOf('Could not load COMMUNITY PLAYLISTS:')===0||
             communityItems.textContent==='No additional published playlists available.'){
            clearPendingFirstCommunity();
            $('#ricoLiveStatus').text('No COMMUNITY playlist available. Open MOS to retry.');
            return;
          }
          tryFirstCommunityPlay();
        });
        firstCommunityPlayObserver.observe(communityItems,{childList:true});
        // Startup loads the catalog; do not spawn a duplicate request.
        // If startup previously failed, retry in response to this PLAY.
        if(!communityRequestNumber||
           communityItems.textContent.indexOf('Could not load COMMUNITY PLAYLISTS:')===0)
          void loadCommunityCatalog();
      }
      return true;
    };
    // Capture before sidPlayer's generic play/pause listener. With no track
    // loaded it would otherwise toggle a silent player, not select a SID.
    if(sharedPlayButton)sharedPlayButton.addEventListener('click',function(event){
      if(!canStartFirstCommunity())return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.ricoStartFirstCommunityIfIdle();
    },true);
    // TEST161: preserve manually selected playlist order; no startup autoplay.
    var COMMUNITY_STARTUP_LAST_KEY='rico-community-startup-last-v1';
    function cancelStartupPlaylist() {
      startupPlaylistPending=false;
      if(startupPlaylistTimer!==null) {
        clearTimeout(startupPlaylistTimer);
        startupPlaylistTimer=null;
      }
    }
    cancelPendingCommunityStartup=cancelStartupPlaylist;
    function showCommunity(visible,tabName) {
      // TEST72: legacy USER LOCAL browser is retired; keep SID bytes only as
      // internal playback buffers. Never expose its duplicated playlist.
      if(!visible&&tabName==='local')visible=true;
      communityActive=visible;
      browserTab=visible?'community':(tabName==='local'?'local':'games');
      var dialog=document.getElementById('chooseSidDialog');
      if(dialog){
        dialog.classList.remove('rico-view-community','rico-view-games','rico-view-local','rico-view-hvsc','rico-view-library','rico-view-ours');
        dialog.classList.add('rico-view-'+browserTab);
      }
      if (communityPanel) communityPanel.style.display=visible?'block':'none';
      if (hvscPanel) hvscPanel.style.display='none';
      if (libraryPanel) libraryPanel.style.display='none';
      var ourPanel=document.getElementById('ricoOurCollectionPanel');
      if(ourPanel)ourPanel.style.display='none';
      if (localPanel) localPanel.style.display=visible?'none':'block';
      if(!visible) player.initFileSelection(); // Refresh the browser list only.
      refreshTabs();
      if (visible){
        // Sync drafts written in a separate tab before displaying COMMUNITY PLAYLISTS.
        restoreRemixes();
        renderRemixes();
        loadCommunityCatalog();
      }
    }
    // TEST71: closing Remix Creator leads directly to the unified COMMUNITY PLAYLISTS.
    window.ricoOpenCommunityFromRemix=function(){
      cancelStartupPlaylist();
      var manager=player.dialogManager;
      if(manager && manager.dialogShown!=='chooseSidDialog'){
        if(manager.dialogShown&&typeof manager.hideDialog==='function')
          manager.hideDialog(manager.dialogShown);
        manager.showDialog('chooseSidDialog');
      }
      // The original dialog manager restores its own LOCAL panel when opening.
      // Set the COMMUNITY view after showDialog so it cannot be overwritten.
      showCommunity(true);
    };
    // TEST74: any route opening Choose A SID starts from COMMUNITY PLAYLISTS,
    // rather than accidentally exposing the old LOCAL view through sidPlayer.
    (function secureChooseSidBrowser(){
      var manager=player.dialogManager;
      if(!manager||typeof manager.showDialog!=='function'||manager.ricoCommunityGuard)return;
      var original=manager.showDialog;
      manager.showDialog=function(id){
        var result=original.apply(this,arguments);
        if(id==='chooseSidDialog')showCommunity(true);
        return result;
      };
      manager.ricoCommunityGuard=true;
    })();
    // TEST131: CSDb ranks releases and groups; SID tunes are optional associations.
    // The three CSDb catalogs are independent of each other and of COMMUNITY PLAYLISTS.
    var ricoRankSongs={};
    // Preserve tab visibility when the user resizes the Choose A SID window.
    function layoutChooseSidTabs(){
      var info=document.getElementById('chooseSidInfo');
      var tabs=document.getElementById('ricoListTabs');
      var dialog=document.getElementById('chooseSidDialog');
      if(!info||!tabs||!dialog||!dialog.offsetWidth)return;
      var required=Math.max(94,Math.ceil(tabs.getBoundingClientRect().bottom-
        info.getBoundingClientRect().top+10));
      info.style.setProperty('height',required+'px','important');
      var top=Math.ceil(info.offsetTop+required+13)+'px';
      ['ricoHvscPanel','ricoCommunityPanel','sidListHolder','ricoLibraryPanel','ricoOurCollectionPanel']
        .forEach(function(id){
          var element=document.getElementById(id);
          if(element)element.style.setProperty('top',top,'important');
        });
    }
    if(typeof ResizeObserver!=='undefined'){
      var tabSizer=new ResizeObserver(layoutChooseSidTabs);
      var tabArea=document.getElementById('ricoListTabs');
      if(tabArea)tabSizer.observe(tabArea);
    }
    window.addEventListener('resize',layoutChooseSidTabs);
    function isCsdbCategory(kind){return kind==='demos'||kind==='onefile'||kind==='groups';}
    function normalizeRankTitle(value){
      return String(value||'').normalize('NFKD').toLowerCase()
        .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
    }
    async function getRankData(kind){
      if(ricoRankCache[kind])return ricoRankCache[kind];
      if(ricoRankWaiting[kind])return ricoRankWaiting[kind];
      ricoRankWaiting[kind]=(async function(){
        var cfg=ricoRankConfig[kind];
        var response=await fetch(cfg.file+'?v=test131',{cache:'no-store'});
        if(!response.ok)throw Error('Ranking unavailable ('+response.status+').');
        var data=await response.json();
        if(isCsdbCategory(kind)){
          if(data.format!=='ricos-csdb-ranking'||!Array.isArray(data.items)||data.items.length!==100)
            throw Error('CSDb ranking incomplete.');
          ricoRankCache[kind]=data;
          ricoRankEntries[kind]=data.items;
          ricoRankSongs[kind]=[];
          if(cfg.sidFile){
            try {
              var tracksResponse=await fetch(cfg.sidFile+'?v=test131',{cache:'no-store'});
              if(tracksResponse.ok){
                var linked=await tracksResponse.json();
                if(linked&&linked.format==='ricos-sid-playlist'&&Array.isArray(linked.tracks)){
                  ricoRankSongs[kind]=linked.tracks;
                }
              }
            }catch(err){console.warn('CSDb SID associations unavailable',err);}
          }
        } else {
          if(data.format!=='ricos-sid-playlist'||!Array.isArray(data.tracks)||data.tracks.length!==100)
            throw Error('Top 100 incomplete.');
          var entries=validatedEntries(data);
          ricoRankCache[kind]=data;
          ricoRankEntries[kind]=entries;
        }
        return data;
      })();
      try{return await ricoRankWaiting[kind];}
      finally{delete ricoRankWaiting[kind];}
    }
    function rankSongsFor(kind,item){
      var key=normalizeRankTitle(item.title);
      return (ricoRankSongs[kind]||[]).filter(function(track){
        return normalizeRankTitle(kind==='groups'?track.group:track.demoTitle)===key;
      });
    }
    function displayRankIntro(kind){
      var intro=document.getElementById('ricoHvscIntro'),cfg=ricoRankConfig[kind];
      intro.textContent=cfg.description;
      if(isCsdbCategory(kind)){
        var link=document.createElement('a');
        link.href=cfg.sourceUrl;
        link.target='_blank';
        link.rel='noopener noreferrer';
        link.textContent='VER RANKING ACTUAL EN CSDb';
        link.className='rico-csdb-source';
        intro.appendChild(link);
      }
    }
    // TEST132: select a TOP to start the existing floating playlist immediately.
    async function showRank(kind){
      cancelStartupPlaylist();
      var cfg=ricoRankConfig[kind],buttonId={
        hvsc:'ricoHvscTab',demos:'ricoDemosTab',onefile:'ricoOnefileTab',
        groups:'ricoGroupsTab',musicians:'ricoMusiciansTab'
      }[kind],button=document.getElementById(buttonId);
      if(!cfg||!button)return;
      button.disabled=true;
      ricoCurrentRank=kind;
      // Prime browser audio during the real click, before any asynchronous fetch.
      {
        try{
          player.initWebAudio();
          if(player.audioContext&&player.audioContext.state==='suspended'){
            var resume=player.audioContext.resume();
            if(resume&&resume.catch)resume.catch(function(){});
          }
        }catch(err){console.warn('Browser audio requires PLAY',err);}
      }
      $('#ricoLiveStatus').text('Loading '+cfg.title+'...');
      try{
        var data=await getRankData(kind);
        if(isCsdbCategory(kind)){
          var items=data.items,tracks=[],trackRanks=[],trackCounts=[];
          items.forEach(function(item,rank){
            var linked=rankSongsFor(kind,item);
            trackCounts.push(linked.length);
            linked.forEach(function(song){tracks.push(song);trackRanks.push(rank);});
          });
          if(tracks.length){
            var ok=await playRankSongs(kind,tracks,cfg.title);
            if(!ok)return;
          }else{
            // If no linked SIDs exist, show every rank as a flat pending row.
            if(activeReferenceStream){activeReferenceStream.cancel();activeReferenceStream=null;}
            referenceSwitchSerial++;
            resetSoftTransition(true);
            player.isPlaying=false;player.isPaused=false;
            $('#playButton').text('Play');
            custom.length=0;
            if(!customActive)activate('custom');
            player.sidList=custom;player.sidListIndex=false;
            player.initFileSelection();
            loadedPlaylistTitle=cfg.title;loadedPlaylistCreator='CSDb ranking';
            activeSharePlaylistId='';
            nameEl.value=cfg.title;landingPlaylists=false;
          }
          activeCsdbRankDisplay={kind:kind,items:items,trackRanks:trackRanks,trackCounts:trackCounts};
          loadedRankedPlaylist=true;
          if(!tracks.length)$('#playButton,#nextSid,#prevSid').prop('disabled',true);
          showLivePlaylist(true);
          $('#ricoLiveStatus').text(tracks.length
            ? '100 '+(kind==='groups'?'groups':'demos')+' · '+tracks.length+' playable SID · '+
              trackCounts.filter(function(n){return n===0;}).length+' pending.'
            : '100 CSDb entries · SID associations pending. Playback unavailable.');
        }else{
          await loadPlaylist(data,0,false,true);
          showLivePlaylist(true);
          $('#ricoLiveStatus').text(cfg.title+' · 100 SID loaded.');
        }
        browserTab=kind;refreshTabs();
        if(player.dialogManager&&player.dialogManager.dialogShown==='chooseSidDialog')
          player.dialogManager.hideDialog('chooseSidDialog');
      }catch(err){
        console.error('Could not start TOP ranking',kind,err);
        $('#ricoLiveStatus').text('Cannot load '+cfg.title+': '+err.message);
      }finally{button.disabled=false;}
    }
    function sceneAlias(value){
      var v=(value||'').trim();
      if(!v||v==='<?> ' .trim()||/^unknown(?: artist)?$/i.test(v))return '';
      var matches=[...v.matchAll(/\(([^()]+)\)/g)];
      if(matches.length)return matches[matches.length-1][1].trim();
      var parts=v.split(/\s*\/\s*/);
      if(parts.length>1&&/^[^\s,&/]+$/.test(parts[0]))return parts[0];
      if(/^[^\s,&]+$/.test(v))return v;
      return '';
    }
    async function playRankSongs(kind,tracks,title){
      if(!Array.isArray(tracks)||!tracks.length)return;
      var cfg=ricoRankConfig[kind],version=tracks[0].sidBase64?1:2;
      var selection={format:'ricos-sid-playlist',version:version,
        name:title||cfg.title,createdBy:'CSDb / HVSC',tracks:tracks};
      hvscStatus.textContent='Loading SID audio...';
      try{
        var applied=version===1?await loadPlaylist(selection,0,false,true):
          await loadStoredPlaylist(selection,false);
        if(applied===false)return false;
        closeChooseAfterPlaylistPlay(true);
        hvscStatus.textContent='SID playback ready.';
        return true;
      }catch(err){
        hvscStatus.textContent='SID unavailable: '+err.message;
        $('#ricoLiveStatus').text('SID unavailable: '+err.message);
        return false;
      }
    }
    function renderCsdbRankRows(kind){
      var data=ricoRankCache[kind],items=data.items;
      var found=0,mapped=0;
      hvscItems.textContent='';
      var fragment=document.createDocumentFragment();
      items.forEach(function(item,index){
        var tracks=rankSongsFor(kind,item);
        if(tracks.length){found++;mapped+=tracks.length;}
        var wrapper=document.createElement('div');wrapper.className='rico-csdb-entry';
        var button=document.createElement('button');button.type='button';
        button.className='rico-csdb-rank-head';
        var rank=document.createElement('span');rank.textContent='#'+(index+1);
        var name=document.createElement('span');name.className='rico-csdb-name';
        name.textContent=item.title;
        var group=document.createElement('span');group.className='rico-csdb-credit';
        group.textContent=kind==='groups'?'CSDb group':(item.group||'');
        var count=document.createElement('span');count.className='rico-csdb-count';
        count.textContent=tracks.length?(tracks.length+' SID'):'SID PENDING';
        button.appendChild(rank);button.appendChild(name);button.appendChild(group);
        button.appendChild(count);
        button.setAttribute('aria-expanded','false');
        var details=document.createElement('div');details.className='rico-csdb-detail';
        details.hidden=true;
        button.addEventListener('click',function(){
          details.hidden=!details.hidden;
          button.setAttribute('aria-expanded',String(!details.hidden));
        });
        if(tracks.length){
          tracks.forEach(function(track){
            var row=document.createElement('div');row.className='rico-csdb-track';
            var label=document.createElement('span');
            label.textContent=track.title||String(track.file||'SID').split('/').pop().replace(/_/g,' ');
            var play=document.createElement('button');play.type='button';play.textContent='PLAY SID';
            play.addEventListener('click',function(){playRankSongs(kind,[track],item.title+' — SID');});
            row.appendChild(label);row.appendChild(play);details.appendChild(row);
          });
        } else {
          details.textContent='SID association pending in HVSC FIX. The CSDb ranking entry is preserved.';
        }
        wrapper.appendChild(button);wrapper.appendChild(details);fragment.appendChild(wrapper);
      });
      hvscItems.appendChild(fragment);
      hvscStatus.textContent='100 '+(kind==='groups'?'groups':'demos')+
        ' · '+found+' entries with SID · '+mapped+' SID linked · '+
        (100-found)+' pending. Rankings are a stored snapshot; check CSDb for live order.';
      hvscLoad.disabled=!mapped;
    }
    function renderRankRows(kind){
      if(isCsdbCategory(kind)){renderCsdbRankRows(kind);return;}
      var data=ricoRankCache[kind],entries=ricoRankEntries[kind];
      if(!data||!entries)return;
      hvscItems.textContent='';hvscStatus.textContent='100 SID · Click a song or press LOAD.';
      entries.forEach(function(item,index){
        var track=data.tracks[index]||{};
        var alias=formatArtistCredit(item.author||'Unknown artist');
        var name=item.name||item.file;
        var row=document.createElement('button');row.type='button';
        row.className='rico-hvsc-row';
        var nr=document.createElement('span');nr.className='rico-hvsc-rank';nr.textContent=index+1;
        var title=document.createElement('span');title.className='rico-hvsc-title';title.textContent=name;
        var who=document.createElement('span');who.className='rico-hvsc-artist';who.textContent=alias;
        row.appendChild(nr);row.appendChild(title);row.appendChild(who);
        row.addEventListener('click',async function(){
          try{
            var applied=await loadPlaylist(data,index,false,true);
            closeChooseAfterPlaylistPlay(applied);
          }catch(error){hvscStatus.textContent='Cannot play SID: '+error.message;}
        });
        hvscItems.appendChild(row);
      });
    }
    if(hvscLoad)hvscLoad.addEventListener('click',async function(){
      var kind=ricoCurrentRank;
      if(isCsdbCategory(kind)){
        var tracks=[];
        ricoRankCache[kind].items.forEach(function(item){
          rankSongsFor(kind,item).forEach(function(t){tracks.push(t);});
        });
        await playRankSongs(kind,tracks,ricoRankConfig[kind].title+' — IDENTIFIED SID');
        return;
      }
      hvscLoad.disabled=true;
      try{
        var applied=await loadPlaylist(await getRankData(kind),0,false,true);
        closeChooseAfterPlaylistPlay(applied);
      }catch(e){hvscStatus.textContent='Could not load playlist: '+e.message;}
      finally{hvscLoad.disabled=false;}
    });
    [['ricoHvscTab','hvsc'],['ricoDemosTab','demos'],['ricoOnefileTab','onefile'],
     ['ricoGroupsTab','groups'],['ricoMusiciansTab','musicians']].forEach(function(pair){
      var button=document.getElementById(pair[0]);
      if(button)button.addEventListener('click',function(){showRank(pair[1]);});
    });

    // TEST62: public playlist metadata on D1; static curated entries stay first.
    var communityApiBase='https://ricos-sid-community.serigrafiamdp.workers.dev';
    // TEST120: retain one compact EDIT button per published playlist.
    // Route metadata and song edits through a theme-colored choice dialog.
    function chooseCommunityEditMode(item){
      return new Promise(function(resolve){
        var cover=document.createElement('div');cover.className='rico-beta-overlay';
        var dialog=document.createElement('div');dialog.className='rico-beta-dialog';
        dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');
        dialog.setAttribute('aria-label','Edit playlist '+item.title);
        var heading=document.createElement('strong');heading.textContent='EDIT PLAYLIST';
        var info=document.createElement('p');info.textContent='Choose what you want to edit in '+item.title+'.';
        var actions=document.createElement('div');actions.className='rico-beta-actions';
        function action(label,value){
          var button=document.createElement('button');
          button.type='button';button.textContent=label;
          button.addEventListener('click',function(event){
            event.preventDefault();event.stopPropagation();finish(value);
          });
          actions.appendChild(button);return button;
        }
        var songs=action('SONGS','songs');
        action('NAME / CREATOR','metadata');action('CANCEL',null);
        dialog.appendChild(heading);dialog.appendChild(info);dialog.appendChild(actions);
        cover.appendChild(dialog);document.body.appendChild(cover);
        var done=false;
        function finish(value){
          if(done)return;done=true;
          document.removeEventListener('keydown',onKey,true);
          cover.remove();resolve(value);
        }
        function onKey(event){if(event.key==='Escape'){event.preventDefault();event.stopPropagation();finish(null);}}
        ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
          dialog.addEventListener(type,function(event){event.stopPropagation();});
        });
        cover.addEventListener('click',function(event){if(event.target===cover)finish(null);});
        document.addEventListener('keydown',onKey,true);
        songs.focus();
      });
    }
    // TEST65: metadata update and delete never act on static curated JSON.
    function communityAuthorizeDialog(action,item){
      return new Promise(function(resolve){
        var cover=document.createElement('div');cover.className='rico-beta-overlay';
        var form=document.createElement('form');form.className='rico-beta-dialog';
        form.setAttribute('role','dialog');form.setAttribute('aria-modal','true');
        form.setAttribute('aria-label',action==='delete'?'Authorize playlist deletion':'Authorize playlist edit');
        var title=document.createElement('strong');title.textContent=action==='delete'?'DELETE PLAYLIST':'EDIT PLAYLIST';
        var msg=document.createElement('p');
        msg.textContent=action==='delete'?
          'Deleting this playlist is permanent and affects everyone. Enter the beta key to authorize.':
          'Change playlist name and creator, then enter the beta key to authorize.';
        form.appendChild(title);form.appendChild(msg);
        var nameInput=null,creatorInput=null;
        function field(value,max,label){
          var input=document.createElement('input');input.type='text';input.value=value;
          input.maxLength=max;input.setAttribute('aria-label',label);input.placeholder=label;
          input.style.marginBottom='8px';form.appendChild(input);return input;
        }
        if(action==='edit'){
          nameInput=field(item.title,100,'Playlist name');
          creatorInput=field(item.createdBy||'',60,'Playlist by');
        }
        var key=document.createElement('input');key.type='password';key.autocomplete='off';
        key.placeholder='BETA KEY';key.setAttribute('aria-label','Beta key');key.required=true;
        form.appendChild(key);
        var controls=document.createElement('div');controls.className='rico-beta-actions';
        var cancel=document.createElement('button');cancel.type='button';cancel.textContent='CANCEL';
        var submit=document.createElement('button');submit.type='submit';submit.textContent='AUTHORIZE';
        controls.appendChild(cancel);controls.appendChild(submit);form.appendChild(controls);
        cover.appendChild(form);document.body.appendChild(cover);
        var done=false;
        function finish(value){if(done)return;done=true;document.removeEventListener('keydown',onKey,true);cover.remove();resolve(value);}
        function onKey(event){if(event.key==='Escape'){event.preventDefault();event.stopPropagation();finish(null);}}
        ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
          form.addEventListener(type,function(event){event.stopPropagation();});
        });
        form.addEventListener('submit',function(event){
          event.preventDefault();event.stopPropagation();
          if(action==='edit'&&(!nameInput.value.trim()||!creatorInput.value.trim()))return;
          finish({key:key.value,name:nameInput?nameInput.value.trim():null,creator:creatorInput?creatorInput.value.trim():null});
        });
        cancel.addEventListener('click',function(){finish(null);});
        cover.addEventListener('click',function(event){if(event.target===cover)finish(null);});
        document.addEventListener('keydown',onKey,true);(nameInput||key).focus();
      });
    }
    window.ricoRefreshCommunityCatalog=loadCommunityCatalog;
    // TEST423: 500 SID is the safe public cap for NEW imported playlists.
    // GitHub's 15-asset limit is PER REQUEST, not a playlist limit.
    var importedPublishing=false;
    async function publishImportedCommunityList(localId){
      if(importedPublishing)return;
      var stored,refs=[],key,created=false;
      try{
        stored=await dbCall('readonly',function(store){return store.get(localId);});
        if(!stored||!Array.isArray(stored.tracks)||!stored.tracks.length)
          throw Error('No local playlist to publish.');
        if(stored.tracks.length>500)
          throw Error('Maximum 500 SID per NEW playlist. The local playlist was not changed.');
        var name=String(stored.name||'').trim();
        var creator=String(stored.createdBy||'').trim();
        if(!creator||creator==='Unknown'){
          var answer=window.prompt('Playlist by:',creator==='Unknown'?'':creator);
          if(answer===null)return;
          creator=answer.trim();
        }
        if(!name||name.length>100||!creator||creator.length>60)
          throw Error('Check playlist name (100 characters) and creator (60 characters).');
        key=await askBetaKeyDialog('PUBLISH');
        if(!key)return;
        importedPublishing=true;
        visiblePublishNotice('PUBLISH · checking '+stored.tracks.length+' SID…',false);
        await ensureBetaServerReady();
        if(stored.version===2){
          if(!stored.tracks.every(validRemixRef))
            throw Error('An imported SID reference is invalid. Your local playlist is unchanged.');
          refs=stored.tracks.map(remixCanonicalRef);
        }else if(stored.version===1){
          // Reuse archived SID by content SHA; resume safely after partial uploads.
          var catalogResponse=await communityReadWithTimeout(communityWriteApi+'/no-hvsc',20000);
          if(!catalogResponse.ok)throw Error('Cannot read NO HVSC (HTTP '+catalogResponse.status+').');
          var archive=await catalogResponse.json();
          if(!archive||!Array.isArray(archive.tracks))
            throw Error('Invalid NO HVSC archive response.');
          var known=new Set(archive.tracks.map(function(x){return x.sidId;}));
          var unique=new Map();
          for(var i=0;i<stored.tracks.length;i++){
            var entry=stored.tracks[i];
            if(!entry||typeof entry.sidBase64!=='string')
              throw Error('Missing SID file at position '+(i+1)+'.');
            var bytes=decode(entry.sidBase64);
            if(bytes.length<118||bytes.length>65536)
              throw Error('SID '+(i+1)+' must be 118 bytes to 64 KB.');
            var id=await binarySidHash(bytes);
            var filename=noHvscFileName({file:entry.file||'track.sid'});
            if(!/^[^<>:*?|\\/]{1,200}\.sid$/i.test(filename))
              throw Error('Invalid SID filename: '+filename);
            var ref={sidId:id,file:filename};
            refs.push(ref);
            if(!unique.has(id))unique.set(id,{sidId:id,file:filename,sidBase64:entry.sidBase64});
          }
          if(new Set(refs.map(remixRefKey)).size!==refs.length)
            throw Error('Duplicate SID entries cannot be published unchanged. Local playlist is preserved.');
          // 10 per POST stays below GitHub's limit of 15 and D1's invocation budget.
          var pending=Array.from(unique.values()).filter(function(x){return !known.has(x.sidId);});
          for(var at=0;at<pending.length;at+=10){
            var batch=pending.slice(at,at+10);
            visiblePublishNotice('ARCHIVING NO HVSC · '+(at+1)+'–'+
              (at+batch.length)+' / '+pending.length+' new SID',false);
            var upload=await fetch(communityWriteApi+'/no-hvsc',{
              method:'POST',
              headers:{'Content-Type':'application/json','X-Beta-Key':key},
              body:JSON.stringify({format:'ricos-no-hvsc-upload',version:1,
                tracks:batch.map(function(x){return {file:x.file,sidBase64:x.sidBase64};})})
            });
            var raw=await upload.text(),receipt={};
            try{receipt=JSON.parse(raw);}catch(parseError){receipt={error:raw.slice(0,200)};}
            if(!upload.ok)throw Error((receipt.error||'NO HVSC archive failed')+
              ' (HTTP '+upload.status+'). Already archived SID remain safe.');
            if(!Array.isArray(receipt.tracks)||receipt.tracks.length!==batch.length||
                batch.some(function(x,j){return receipt.tracks[j].sidId!==x.sidId;}))
              throw Error('Archive confirmation incomplete at SID '+(at+1)+'.');
          }
        }else throw Error('Unsupported local playlist format.');
        if(new Set(refs.map(remixRefKey)).size!==refs.length)
          throw Error('Duplicate SID references. Local copy preserved.');
        if(!refs.every(validRemixRef))
          throw Error('Invalid SID reference. Local copy preserved.');
        var payload={format:'ricos-sid-playlist',version:2,
          name:name,createdBy:creator,tracks:refs};
        var body=JSON.stringify(payload);
        if(new TextEncoder().encode(body).length>179000)
          throw Error('Playlist metadata exceeds Cloudflare 180 KB request limit. Shorten filenames before publishing.');
        // Check D1 first; a lost response must not produce a duplicate playlist.
        var id=stored.pendingPublicId||'';
        if(!id)id=await findExistingPublishedRemix({name:name,creator:creator},refs);
        if(!id){
          visiblePublishNotice('PUBLISH · saving '+refs.length+' SID to D1…',false);
          var controller=new AbortController(),timer=setTimeout(function(){controller.abort();},25000);
          var response;
          try{
            response=await fetch(communityWriteApi+'/playlists',{
              method:'POST',headers:{'Content-Type':'application/json','X-Beta-Key':key},
              body:body,signal:controller.signal
            });
          }catch(error){
            if(error&&error.name==='AbortError')
              throw Error('D1 timed out. Publication not confirmed; check public catalog before retrying.');
            throw Error('Cloudflare connection: '+(error&&error.message||error));
          }finally{clearTimeout(timer);}
          var serverText=await response.text(),result={};
          try{result=JSON.parse(serverText);}
          catch(parseError){result={error:serverText.slice(0,220)};}
          if(!response.ok)throw Error((result.error||'D1 publication failed')+' (HTTP '+response.status+')');
          if(!result.id)throw Error('D1 did not return playlist ID. Check catalog before retry.');
          id=result.id;created=true;
        }
        stored.pendingPublicId=id;
        await dbCall('readwrite',function(store){return store.put(stored);});
        visiblePublishNotice('PUBLISH · verifying '+refs.length+' SID in public D1…',false);
        await verifyRemoteOrder(communityWriteApi+'/playlists/'+encodeURIComponent(id),refs,'playlist');
        stored.confirmedPublicId=id;
        await dbCall('readwrite',function(store){return store.put(stored);});
        visiblePublishNotice('PUBLISHED AND VERIFIED · '+name+' · '+refs.length+' SID',true);
        // Public save is complete; an order refresh failure is not a failed publish.
        if(created&&typeof window.ricoPromoteNewCommunityPlaylist==='function'){
          try{await window.ricoPromoteNewCommunityPlaylist(id,key);}
          catch(error){console.warn('Published; order refresh pending:',error);}
        }
        try{await loadCommunityCatalog();}
        catch(error){console.warn('Published; refresh pending:',error);}
        try{await refreshSaved();}
        catch(error){console.warn('Local catalog refresh pending:',error);}
      }catch(error){
        var message='PUBLISH FAILED · '+(error&&error.message||error);
        visiblePublishNotice(message,true);
        window.alert(message);
      }finally{importedPublishing=false;}
    }
    // TEST73: local imported V1 playlists join the same Community list.
    // They are private IndexedDB records, never sent to D1 or HVSC.
    async function renderLocalImportedCommunityRows(){
      if(!communityItems)return;
      var rows=await dbCall('readonly',function(store){return store.getAll();});
      Array.prototype.forEach.call(
        communityItems.querySelectorAll('.rico-community-import-row'),
        function(node){node.remove();}
      );
      var fragment=document.createDocumentFragment();
      rows.filter(function(d){return d&&d.format==='ricos-sid-playlist'&&
        (d.version===1||d.version===2)&&Array.isArray(d.tracks)&&!d.confirmedPublicId;}).sort(function(a,b){
          return String(b.updatedAt||b.createdAt||'').localeCompare(String(a.updatedAt||a.createdAt||''));
        }).forEach(function(item){
        var row=document.createElement('div');
        row.className='rico-community-row rico-community-import-row';
        var label=document.createElement('span');label.className='rico-community-label';
        label.textContent=item.name+' — Playlist by '+(item.createdBy||'Unknown')+
          ' · '+item.tracks.length+' SID';
        row.appendChild(label);
        addPrivateCommunityArrows(row,'local:'+item.id);
        function action(name,callback,disabled){
          var button=document.createElement('button');button.type='button';
          button.textContent=name;button.disabled=!!disabled;
          button.addEventListener('click',function(event){
            event.stopPropagation();if(!button.disabled)callback();
          });
          row.appendChild(button);
          return button;
        }
        action('PLAY',async function(){
          try{
            var stored=await dbCall('readonly',function(store){return store.get(item.id);});
            if(!stored)throw Error('Local playlist no longer available.');
            currentId=item.id;
            var applied=await loadStoredPlaylist(stored,true);
            if(applied===false)return;
            closeChooseAfterPlaylistPlay(applied);
            say('Loaded locally: '+stored.name);
          }catch(error){say(error.message||'Could not load local playlist.');}
        },false);
        var editLocal=action('EDIT',async function(){
          if(editLocal.disabled)return;
          editLocal.disabled=true;
          try{await editLocalCommunityItem(item);}
          catch(error){say('EDIT: '+error.message);}
          finally{editLocal.disabled=false;}
        },false);
        editLocal.title='Edit name and creator of this saved local list.';
        action('DELETE',async function(){
          if(!window.confirm('Delete local playlist '+item.name+' from this browser?'))return;
          try{
            await dbCall('readwrite',function(store){return store.delete(item.id);});
            if(currentId===item.id)currentId='';
            await refreshSaved();
            say('Local playlist deleted: '+item.name);
          }catch(error){say(error.message||'Could not delete local playlist.');}
        },false);
        // TEST423: handle both imported V1 files and V2 reference playlists.
        var publish=action(item.confirmedPublicId?'PUBLISHED':'PUBLISH',function(){
          publishImportedCommunityList(item.id);
        },!!item.confirmedPublicId);
        publish.title=item.confirmedPublicId?'Verified public playlist in D1':
          'Publish up to 500 SID, automatically archiving imports in batches.';
        fragment.appendChild(row);
      });
      // Newly saved local imports are shown above published catalogs.
      communityItems.insertBefore(fragment,communityItems.firstChild);
      restorePrivateCommunityPositions();
      restorePinnedCommunityPositions();
    }

    // TEST89: consistent EDIT controls. Static GitHub catalogs must never be
    // mutated through the D1 API; opening EDIT creates a private editable copy.
    async function editLocalCommunityItem(item){
      var original=await dbCall('readonly',function(store){return store.get(item.id);});
      if(!original)throw Error('Local playlist no longer available.');
      var name=window.prompt('EDIT LOCAL PLAYLIST — Name:',original.name);
      if(name===null)return;
      name=name.trim().slice(0,100);
      if(!name)throw Error('Playlist name cannot be empty.');
      var creator=window.prompt('EDIT LOCAL PLAYLIST — Playlist by:',original.createdBy||'Unknown');
      if(creator===null)return;
      creator=creator.trim().slice(0,60);
      if(!creator)throw Error('Playlist creator cannot be empty.');
      original.name=name;original.createdBy=creator;
      original.updatedAt=new Date().toISOString();
      await dbCall('readwrite',function(store){return store.put(original);});
      await refreshSaved();
      await renderLocalImportedCommunityRows();
      say('Edited local playlist: '+name+'. Public catalogs unchanged.');
    }
    async function editStaticCommunityItem(item){
      var response=await fetch(item.file,{cache:'no-store'});
      if(!response.ok)throw Error('Could not open curated playlist.');
      var source=await response.json();
      if(!source||source.format!=='ricos-sid-playlist'||!Array.isArray(source.tracks))
        throw Error('Unsupported curated playlist.');
      if(source.version===2 && source.tracks.every(function(t){return t&&t.pack&&t.file;})){
        if(remixDrafts.length>=25)throw Error('Maximum 25 Remix drafts.');
        remixCounter++;
        var draft={id:'remix-'+Date.now()+'-'+remixCounter,
          name:('REMIX '+(source.name||item.title)).slice(0,100),creator:'',
          tracks:source.tracks.map(function(t){return {pack:t.pack,file:t.file,title:t.title||t.file,artist:t.artist||''};})};
        remixDrafts.push(draft);remixTarget=draft.id;remixOpen=true;
        preserveRemixes();renderRemixes();
        remixNotice('Editable REMIX copy created. The original community playlist stays unchanged.');
        return;
      }
      if(source.version!==1)throw Error('This playlist format cannot be edited here.');
      validatedEntries(source); // Validate every SID before saving a local copy.
      var copyName=window.prompt('EDIT — Create a local copy (original remains unchanged):',
        (source.name||item.title)+' - MY EDIT');
      if(copyName===null)return;
      copyName=copyName.trim().slice(0,100);
      if(!copyName)throw Error('Enter a name for the editable copy.');
      var author=window.prompt('Playlist by:',source.createdBy||'RICO');
      if(author===null)return;
      author=author.trim().slice(0,60);
      if(!author)throw Error('Enter a playlist creator.');
      var saved={format:'ricos-sid-playlist',version:1,
        id:'list-'+Date.now()+'-'+Math.random().toString(36).slice(2,9),
        name:copyName,createdBy:author,createdAt:new Date().toISOString(),
        updatedAt:new Date().toISOString(),tracks:source.tracks.map(function(t){
          return {file:t.file,sidBase64:t.sidBase64};
        })};
      await dbCall('readwrite',function(store){return store.put(saved);});
      await refreshSaved();
      say('Editable local copy saved: '+copyName+'. Original community list unchanged.');
    }
    window.ricoRenderLocalImportedRows=renderLocalImportedCommunityRows;
    // TEST422: replacement PUBLISH used only by unpublished COMMUNITY rows.
    // Same BETA_EDIT_KEY, same D1, same Cloudflare /playlists endpoint.
    async function publishCommunityRowDirect(draftId){
      if(remixBusy)return;
      var draft=remixDrafts.find(function(d){return d.id===draftId;});
      if(!draft||draft.remoteEditId)return;
      var name=String(draft.name||'').trim(),creator=String(draft.creator||'').trim();
      if(!name||!creator||name.length>100||creator.length>60){
        visiblePublishNotice('PUBLISH FAILED: check name and creator.',true);return;
      }
      if(!Array.isArray(draft.tracks)||!draft.tracks.length||draft.tracks.length>500){
        visiblePublishNotice('PUBLISH FAILED: maximum 500 SID for a NEW Community playlist. Draft unchanged.',true);return;
      }
      var refs=draft.tracks.map(remixCanonicalRef);
      if(!refs.every(validRemixRef)||new Set(refs.map(remixRefKey)).size!==refs.length){
        visiblePublishNotice('PUBLISH FAILED: invalid or repeated SID references. Draft preserved.',true);return;
      }
      var key=await askBetaKeyDialog('PUBLISH');
      if(!key)return;
      remixBusy=true;
      visiblePublishNotice('PUBLISH · checking existing D1 lists…',false);
      var remoteId=draft.pendingPublishedId||'',created=false;
      try{
        // A lost response must never produce another copy of the same playlist.
        if(!remoteId){
          remoteId=await findExistingPublishedRemix(draft,refs);
          if(remoteId){
            draft.pendingPublishedId=remoteId;
            preserveRemixes();
          }
        }
        if(!remoteId){
          visiblePublishNotice('PUBLISH · sending '+refs.length+' SID to D1…',false);
          var controller=new AbortController();
          var timeout=setTimeout(function(){controller.abort();},25000);
          var response;
          try{
            response=await fetch(communityWriteApi+'/playlists',{
              method:'POST',headers:{'Content-Type':'application/json','X-Beta-Key':key},
              body:JSON.stringify({format:'ricos-sid-playlist',version:2,
                name:name,createdBy:creator,tracks:refs}),
              signal:controller.signal
            });
          }catch(error){
            if(error&&error.name==='AbortError')
              throw Error('Cloudflare POST timed out. The result is unknown. Check D1 before retrying.');
            throw Error('Cloudflare connection error: '+(error&&error.message||error));
          }finally{clearTimeout(timeout);}
          var raw=await response.text(),receipt;
          try{receipt=JSON.parse(raw);}catch(e){receipt={error:raw.slice(0,200)||'No JSON response'};}
          if(!response.ok)
            throw Error((receipt.error||'Publication rejected')+' (HTTP '+response.status+').'+
              (response.status===403?' Use the original beta key, not the deploy token.':''));
          if(!receipt.id)throw Error('No playlist ID returned; check D1 before retrying.');
          remoteId=receipt.id;
          draft.pendingPublishedId=remoteId;
          preserveRemixes();
          created=true;
        }
        visiblePublishNotice('PUBLISH · verifying all '+refs.length+' SID in D1…',false);
        await verifyRemoteOrder(communityWriteApi+'/playlists/'+encodeURIComponent(remoteId),
          refs,'playlist');
        // Only after verified readback is the local draft retired.
        if(activeRemixDraftId===draft.id){
          var same=activeReferenceTracks&&activeReferenceTracks.length===refs.length&&
            activeReferenceTracks.every(function(t,i){return remixRefKey(t)===remixRefKey(refs[i]);});
          activePublicPlaylist=same?{remoteId:remoteId,name:name,createdBy:creator,
            tracks:refs.slice(),originalCount:refs.length,dirtyOrder:false}:null;
          activeRemixDraftId=null;activeLocalOrderDirty=false;
          renderLivePlaylist();
        }
        remixDrafts=remixDrafts.filter(function(d){return d.id!==draft.id;});
        if(preferredRemixDestination===draft.id)rememberRemixDestination('published:'+remoteId);
        if(communityNewestDraftId===draft.id)communityNewestDraftId='';
        if(remixTarget===draft.id)remixTarget='';
        preserveRemixes();
        visiblePublishNotice('PUBLISHED AND VERIFIED · '+name+' · '+refs.length+' SID',true);
        // Secondary catalog ordering can fail without undoing the D1 save.
        if(created&&typeof window.ricoPromoteNewCommunityPlaylist==='function'){
          try{await window.ricoPromoteNewCommunityPlaylist(remoteId,key);}
          catch(error){console.warn('Published; catalog order pending:',error);}
        }
        try{await loadCommunityCatalog();}
        catch(error){console.warn('Published; catalog refresh pending:',error);}
      }catch(error){
        var message=(draft.pendingPublishedId?'PUBLISH NOT VERIFIED · existing D1 ID kept. ':'PUBLISH FAILED · ')+
          (error&&error.message||String(error));
        visiblePublishNotice(message,true);
        window.alert(message);
        preserveRemixes();
      }finally{
        remixBusy=false;
        renderRemixes();
      }
    }
    // In-progress remix rows visually share the public community list.
    // They exist only within this visitor's browser session until PUBLISH succeeds.
    function renderRemixCommunityRows(){
      if(!communityItems)return;
      // TEST144: re-use EDIT as REPUBLISH on the published row only when +
      // has left changes pending; do not add another button or duplicate a list.
      Array.prototype.forEach.call(communityItems.querySelectorAll('.rico-community-catalog-row'),function(row){
        var edit=row.querySelector('.rico-community-edit');
        if(!edit)return;
        var key=row.dataset.communityOrderKey||'';
        var id=key.indexOf('remote:')===0?key.slice(7):'';
        var pending=id&&remixDrafts.find(function(d){
          return d.remoteEditId===id&&Array.isArray(d.baseTracks)&&
            remixTrackKeys(d.tracks)!==remixTrackKeys(d.baseTracks);
        });
        edit.textContent=pending?'REPUBLISH':'EDIT';
        var description=row.querySelector('.rico-community-description');
        if(description){
          var original=row.dataset.communityBaseDescription||description.textContent;
          description.textContent=pending
            ? original.replace(/ · \d+ SID$/, ' · '+pending.tracks.length+' SID')
            : original;
        }
      });
      Array.prototype.forEach.call(communityItems.querySelectorAll('.rico-community-remix-row'),function(el){el.remove();});
      if(!remixDrafts.length)return;
      var fragment=document.createDocumentFragment();
      remixDrafts.slice().reverse().filter(function(d){return !d.remoteEditId;}).forEach(function(d){
        var row=document.createElement('div');row.className='rico-community-row rico-community-remix-row';
        var label=document.createElement('span');label.className='rico-community-label';
        label.textContent=d.name+' — Playlist by '+(d.creator||'Unknown')+' · '+d.tracks.length+' SID';
        row.appendChild(label);
        addPrivateCommunityArrows(row,'remix:'+d.id);
        function action(name,callback,disabled){
          var button=document.createElement('button');button.type='button';button.textContent=name;
          button.disabled=!!disabled;button.addEventListener('click',function(e){e.stopPropagation();callback();});
          row.appendChild(button);
        }
        action('PLAY',function(){window.ricoPlayRemixDraftFromCommunity(d.id);},!d.tracks.length);
        action('EDIT',function(){window.ricoOpenRemixDraft(d.id);},false);
        action('DELETE',function(){
          if(!window.confirm('Delete unpublished REMIX '+d.name+' from this browser? Public playlists remain unchanged.'))return;
          remixDrafts=remixDrafts.filter(function(x){return x.id!==d.id;});
          if(remixTarget===d.id)remixTarget=remixDrafts.length?remixDrafts[0].id:'';
          preserveRemixes();renderRemixes();
          say('Deleted local REMIX draft: '+d.name+'.');
        },false);
        // TEST422: the old REMIX publish handler is no longer used by this row.
        action(remixBusy?'PUBLISHING…':'PUBLISH',function(){publishCommunityRowDirect(d.id);},!d.tracks.length||remixBusy);
        fragment.appendChild(row);
      });
      communityItems.appendChild(fragment);
      restorePrivateCommunityPositions();
      if(communityNewestDraftId){
        var newestRow=Array.prototype.find.call(
          communityItems.querySelectorAll('.rico-community-remix-row'),
          function(row){return row.dataset.communityOrderKey==='remix:'+communityNewestDraftId;});
        if(newestRow)communityItems.insertBefore(newestRow,communityItems.firstChild);
      }
      restorePinnedCommunityPositions();
    }
    window.ricoRenderRemixCommunityRows=renderRemixCommunityRows;
    async function loadCommunityCatalog() {
      if (!communityItems) return;
      var requestNumber=++communityRequestNumber;
      communityItems.textContent='Loading community playlists...';
      try {
        var response=await fetch('community/playlists.json',{cache:'no-store'});
        if(!response.ok) throw Error('Catalog unavailable ('+response.status+').');
        var catalog=await response.json();
        if (!catalog || catalog.format!=='ricos-community-catalog' || catalog.version!==1 ||
            !Array.isArray(catalog.playlists)) throw Error('Unsupported community catalog.');
        // Append public user playlists after manually curated playlists.
        try{
          var remoteResponse=await ricoCommunityOfflineFetch(communityApiBase+'/playlists','catalog.json');
          if(!remoteResponse.ok)throw Error('Public service returned '+remoteResponse.status);
          var remoteCatalog=await remoteResponse.json();
          if(remoteCatalog&&Array.isArray(remoteCatalog.playlists)){
            // D1 /playlists currently returns created_at ASC (oldest first).
            // Display newest first without needing to redeploy the Worker.
            var newestPublished=remoteCatalog.playlists.slice().reverse()
              .filter(function(entry){
                return entry&&typeof entry.title==='string'&&
                  typeof entry.id==='string'&&/^[a-z0-9-]{12,48}$/i.test(entry.id);
              }).map(function(entry){
                return {
                  id:entry.id,title:entry.title,createdBy:entry.createdBy||'Unknown',
                  tracks:Number(entry.tracks)||0,remoteId:entry.id
                };
              });
            // TEST110: Once a matching D1 playlist exists, show the editable
            // copy instead of an identically named stale GitHub static row.
            var adopted=newestPublished.some(function(t){
              return t.title==='OLD SID COLLECTION RICO'&&t.createdBy==='RICO';
            });
            if(adopted)catalog.playlists=catalog.playlists.filter(function(t){
              return t.id!=='old-sid-collection-rico';
            });
            // TEST162: once the 20-track public Los Pat Moritas list has been
            // successfully expanded to 34, remove the obsolete embedded/static
            // copy from the visible Community catalog. Never hide it before then.
            var lpmComplete=newestPublished.some(function(t){
              return t.remoteId==='8cf5e857-19d3-48cf-a154-53f046ee65e2'&&
                Number(t.tracks)>=34;
            });
            if(lpmComplete)catalog.playlists=catalog.playlists.filter(function(t){
              return t.id!=='los-pat-moritas';
            });
            // Keep remaining historical GitHub playlists after published user playlists.
            publishedRemixChoices=newestPublished.map(function(item){
              return {id:item.remoteId,title:item.title,tracks:item.tracks};
            });
            catalog.playlists=newestPublished.concat(catalog.playlists);
          }
        }catch(remoteError){
          console.warn('Public user playlists unavailable, showing curated list only',remoteError);
        }
        if(requestNumber!==communityRequestNumber) return;
        await readCommunityServerOrder();
        if(requestNumber!==communityRequestNumber) return;
        catalog.playlists=sortCommunityPlaylists(catalog.playlists);
        communityItems.textContent='';
        renderRemixCommunityRows();
        if(!catalog.playlists.length && !remixDrafts.length) {
          await renderLocalImportedCommunityRows();
          if(communityItems.children.length)return;
          cancelStartupPlaylist();
          communityItems.textContent='No additional published playlists available.';
          return;
        }
        var startupPlayable=[];
        var sharedOpen=null;
        catalog.playlists.forEach(function(item){
          if(!item || typeof item.title!=='string' ||
             !(item.remoteId ? /^[a-z0-9-]{12,48}$/i.test(item.remoteId) :
               typeof item.file==='string' &&
               /^community\/playlists\/[a-zA-Z0-9_-]+\.json$/.test(item.file))) return;
          var row=document.createElement('div');
          row.className='rico-community-row rico-community-catalog-row';
          row.dataset.communityOrderKey=communityItemOrderKey(item);
          row.dataset.communityTitle=item.title;
          row.tabIndex=0;
          row.setAttribute('role','button');
          row.setAttribute('aria-label','Load playlist '+item.title);
          // TEST36: keep stars inside the label block, preventing flex clipping.
          // Curator credit comes from createdBy; individual SID artists stay unchanged.
          var label=document.createElement('span');
          label.className='rico-community-label';
          var description=document.createElement('span');
          description.className='rico-community-description';
          description.textContent=item.title+' — Playlist by '+(item.createdBy||'Unknown')+' · '+(Number(item.tracks)||0)+' SID';
          row.dataset.communityBaseDescription=description.textContent;
          label.appendChild(description);
          var orderButtons=document.createElement('span');
          orderButtons.className='rico-community-order-controls';
          var moveUp=document.createElement('button');
          moveUp.type='button';moveUp.className='rico-community-up';moveUp.textContent='↑';
          var moveDown=document.createElement('button');
          moveDown.type='button';moveDown.className='rico-community-down';moveDown.textContent='↓';
          bindReorderArrows($(moveUp),-1,function(step){moveCommunityRow(row,step);});
          bindReorderArrows($(moveDown),1,function(step){moveCommunityRow(row,step);});
          orderButtons.appendChild(moveUp);orderButtons.appendChild(moveDown);

          var button=document.createElement('button');
          button.type='button';button.textContent='PLAY';
          row.appendChild(label);row.appendChild(orderButtons);row.appendChild(button);
          // One small SHARE action per published/curated public playlist.
          var shareButton=document.createElement('button');
          shareButton.type='button';
          shareButton.className='rico-community-share';
          shareButton.textContent='SHARE';
          shareButton.title='Copy direct link to '+item.title;
          shareButton.setAttribute('aria-label','Copy share link for '+item.title);
          shareButton.addEventListener('click',function(event){
            event.stopPropagation();
            void copyPlaylistShareLink(item.remoteId||item.id);
          });
          row.appendChild(shareButton);
          if(item.remoteId){
            var editButton=document.createElement('button');
            editButton.type='button';editButton.textContent='EDIT';
            editButton.className='rico-community-edit';
            var deleteButton=document.createElement('button');
            deleteButton.type='button';deleteButton.textContent='DELETE';
            editButton.addEventListener('click',async function(event){
              event.stopPropagation();
              if(editButton.disabled)return;
              editButton.disabled=true;
              try{
                var pending=remixDrafts.find(function(d){
                  return d.remoteEditId===item.remoteId&&Array.isArray(d.baseTracks)&&
                    remixTrackKeys(d.tracks)!==remixTrackKeys(d.baseTracks);
                });
                if(pending){
                  await publishRemix(pending.id);
                  if(communityOrderStatus)communityOrderStatus.textContent=
                    remixDrafts.some(function(d){return d.id===pending.id;})
                      ? $('#ricoRemixStatus').text() : 'REPUBLISH OK';
                  return;
                }
                var mode=await chooseCommunityEditMode(item);
                if(mode==='songs'){
                  // TEST163: editing a published playlist prepares a private
                  // draft, not a playback session. Keep COMMUNITY PLAYLISTS
                  // visible so its updated SID count and REPUBLISH are usable.
                  await beginPublishedEdit(item.remoteId);
                  return;
                }
                if(mode!=='metadata')return;
                var auth=await communityAuthorizeDialog('edit',item);
                if(!auth)return;
                await ensureBetaServerReady();
                var capabilitiesResponse=await fetch(communityApiBase+'/capabilities',{cache:'no-store'});
                var capabilities=await capabilitiesResponse.json();
                if(capabilities.editMode!=='metadata-and-delete')throw Error('New Cloudflare Worker not deployed. No changes made.');
                var resp=await fetch(communityApiBase+'/playlists/'+encodeURIComponent(item.remoteId),{
                  method:'PATCH',headers:{'Content-Type':'application/json','X-Beta-Key':auth.key},
                  body:JSON.stringify({name:auth.name,createdBy:auth.creator})
                });
                var result=await resp.json();
                if(!resp.ok)throw Error(result.error||'Could not edit playlist.');
                // TEST219: the same successfully accepted beta-key edit moves
                // this published playlist to the top for all visitors.
                if(result.updated===true&&typeof window.ricoPromoteEditedCommunityPlaylist==='function')
                  await window.ricoPromoteEditedCommunityPlaylist(item.remoteId,auth.key);
                if(activePublicPlaylist&&activePublicPlaylist.remoteId===item.remoteId){
                  activePublicPlaylist.name=result.title;activePublicPlaylist.createdBy=result.createdBy;
                  loadedPlaylistTitle=result.title;loadedPlaylistCreator=result.createdBy;renderLivePlaylist();
                }
                await loadCommunityCatalog();say('Playlist metadata updated: '+result.title);
              }catch(error){
                say('EDIT: '+error.message);
                if(communityOrderStatus)communityOrderStatus.textContent=error.message;
              }
              finally{editButton.disabled=false;}
            });
            deleteButton.addEventListener('click',async function(event){
              event.stopPropagation();
              var auth=await communityAuthorizeDialog('delete',item);
              if(!auth)return;
              if(!window.confirm('DELETE '+item.title+' permanently for everyone? This cannot be undone.'))return;
              deleteButton.disabled=true;
              try{
                await ensureBetaServerReady();
                var capabilitiesResponse=await fetch(communityApiBase+'/capabilities',{cache:'no-store'});
                var capabilities=await capabilitiesResponse.json();
                if(capabilities.editMode!=='metadata-and-delete')throw Error('New Cloudflare Worker not deployed. No changes made.');
                var resp=await fetch(communityApiBase+'/playlists/'+encodeURIComponent(item.remoteId),{
                  method:'DELETE',headers:{'X-Beta-Key':auth.key}
                });
                var result=await resp.json();
                if(!resp.ok)throw Error(result.error||'Could not delete playlist.');
                if(activePublicPlaylist&&activePublicPlaylist.remoteId===item.remoteId){
                  activePublicPlaylist=null;renderLivePlaylist();
                }
                if(selectedCommunityId===item.remoteId)selectedCommunityId='';
                await loadCommunityCatalog();say('Public playlist deleted: '+item.title);
              }catch(error){say('Delete failed: '+error.message);}
              finally{deleteButton.disabled=false;}
            });
            row.appendChild(editButton);row.appendChild(deleteButton);
          }else{
            var editCurated=document.createElement('button');
            editCurated.type='button';editCurated.textContent='EDIT';
            editCurated.title='Create an editable personal copy. Original curated playlist remains unchanged.';
            editCurated.addEventListener('click',async function(event){
              event.stopPropagation();
              editCurated.disabled=true;
              try{await editStaticCommunityItem(item);}
              catch(error){say('EDIT: '+error.message);}
              finally{editCurated.disabled=false;}
            });
            row.appendChild(editCurated);
          }
          // TEST368: single pin icon immediately to the RIGHT of DELETE
          // (or rightmost action for a curated/static public playlist).
          appendCommunityPin(row,item);
          communityItems.appendChild(row);
          if(item.id && item.id===selectedCommunityId) row.classList.add('rico-community-selected');
          async function openPlaylist(isStartup,isShared,options) {
            // TEST384: name = browse, PLAY = start from #1, selected PLAY/MIC =
            // fade to that specific SID. Do not touch the current audio on browse.
            // TEST410: a late metadata fetch must not reopen a superseded list.
            var metadataTicket=++ricoBrowseRequestTicket;
            var browseOnly=!!(options&&options.browseOnly);
            var requestedIndex=options&&Number.isInteger(options.startIndex)?options.startIndex:0;
            var wantsKaraoke=!!(options&&options.karaoke);
            if(!isStartup) cancelStartupPlaylist();
            button.disabled=true;
            row.setAttribute('aria-busy','true');
            try {
              var result=item.remoteId ? await ricoCommunityOfflineFetch(communityApiBase+'/playlists/'+encodeURIComponent(item.remoteId),'playlists/'+encodeURIComponent(item.remoteId)+'.json') : await fetch(item.file,{cache:'no-store'});
              if(!result.ok) throw Error('Playlist unavailable.');
              var body=await result.text();
              if(body.length>90*1024*1024) throw Error('Playlist too large.');
              var data=JSON.parse(body);
              // A user's explicit PLAY opens the locally edited version of the
              // same published playlist, so + additions are visible before REPUBLISH.
              var pending=!isStartup&&!isShared&&item.remoteId?remixDrafts.find(function(d){
                return d.remoteEditId===item.remoteId&&Array.isArray(d.baseTracks)&&
                  remixTrackKeys(d.tracks)!==remixTrackKeys(d.baseTracks);
              }):null;
              var chosen=options&&options.previewData?options.previewData:pending?{
                format:'ricos-sid-playlist',version:2,
                name:pending.name,createdBy:pending.creator,
                tracks:pending.tracks.map(remixCanonicalRef)
              }:data;
              // TEST432: filter both A/B browse previews and PLAY before any SID
              // metadata is displayed. Keep SHARE's intended surviving track.
              var screenedPlaylist=test432ScreenPlaylist(chosen,
                isShared?sharedStartIndex:requestedIndex);
              chosen=screenedPlaylist.data;
              var screenedStartIndex=screenedPlaylist.index;
              // TEST406: retain a callable source for each playlist window.
              // The catalog row closure can still request the original audio
              // loader even after MOS is closed and the other list is active.
              var windowSource={
                item:item,data:chosen,
                playFrom:function(index,karaoke,fromPinned){
                  return openPlaylist(false,false,{
                    startIndex:index,karaoke:!!karaoke,
                    previewData:windowSource.data,
                    fromPinnedFirst:!!fromPinned
                  });
                }
              };
              // Browsing the name does not call loadStoredPlaylist, loadSIDData,
              // playSong, or any fade/audio method. Keep playing music intact.
              if(browseOnly){
                if(!chosen||!Array.isArray(chosen.tracks)||!chosen.tracks.length)
                  throw Error('Playlist has no songs to browse.');
                // Complete metadata before painting any songs in A or B.
                await ricoCompletePlaylistLabels(chosen);
                if(metadataTicket!==ricoBrowseRequestTicket)return;
                // TEST401: another NAME opens a SECOND window, never
                // replacing the original panel or starting any audio.
                var nextBrowseKey=String(item.remoteId||item.id||item.file||'');
                var primaryPanel=document.getElementById('ricoLivePlaylist');
                var playingReady=!landingPlaylists&&!!loadedPlaylistTitle&&
                  primaryPanel&&!!primaryPanel.querySelector(
                    '#ricoLivePlaylistItems .rico-live-row');
                if(!ricoPrimaryBrowseKey&&playingReady)
                  ricoPrimaryBrowseKey='playing:'+loadedPlaylistTitle;
                if(ricoPrimaryBrowseKey&&ricoPrimaryBrowseKey!==nextBrowseKey){
                  if(showSecondaryBrowseWindow(chosen,item,function(index,karaoke){
                    void openPlaylist(false,false,{
                      startIndex:index,karaoke:karaoke,previewData:chosen,
                      fromSecondary:true
                    });
                  })){
                    selectedCommunityId=item.id||item.file;
                    closeChooseAfterPlaylistPlay(true);
                    return;
                  }
                }
                if(!ricoPrimaryBrowseKey)ricoPrimaryBrowseKey=nextBrowseKey;
                ricoCurrentWindowSource=windowSource;
                clearCommunityBrowse();
                communityBrowsePreview=createCommunityBrowse(chosen,item,
                  function(index,karaoke){
                    var browsing=communityBrowsePreview;
                    if(!browsing)return;
                    // TEST408: A is the original window. With B open,
                    // clicking a song in A must not destroy B's preview.
                    void openPlaylist(false,false,{
                      startIndex:index,karaoke:karaoke,
                      previewData:browsing.data,
                      fromPrimaryWithSecondary:!!ricoSecondaryHost
                    });
                  });
                selectedCommunityId=item.id||item.file;
                showLivePlaylist(true);
                closeChooseAfterPlaylistPlay(true);
                return;
              }
              // Ignore a late auto-load if the visitor picked a different source.
              if(isStartup && !startupPlaylistPending) return;
              if(isStartup) cancelStartupPlaylist();
              // TEST403: a PLAY from window 2 transfers the active controls
              // to window 2 but preserves window 1 on screen.
              var fromSecond=!!(options&&options.fromSecondary&&ricoSecondaryHost);
              var fromPinned=!!(options&&options.fromPinnedFirst&&
                ricoPinnedFirstHost&&ricoInactiveWindowSource);
              var promoted=fromSecond&&beginSecondaryPlaylistPromotion();
              var returned=fromPinned&&!promoted&&beginPinnedPlaylistPromotion();
              // TEST408: keeping B open while playback starts in A is
              // not an A-to-B handoff. B has its own DOM and metadata reader.
              // Dispose only A's silent preview, never B's separate window.
              var keepSecondary=!!(options&&options.fromPrimaryWithSecondary&&
                ricoSecondaryHost&&!promoted&&!returned);
              clearCommunityBrowse();
              if(!promoted&&!returned&&!keepSecondary){
                removePlayingWindow();
                ricoPrimaryBrowseKey='';
              }
              var startAt=screenedStartIndex;
              var applied;
              try{
                applied=await loadStoredPlaylist(chosen,false,item.remoteId||null,
                  startAt); // Keep the existing audio transition unchanged.
              }catch(loadError){
                if(promoted)finishSecondaryPlaylistPromotion(false);
                if(returned)finishPinnedPlaylistPromotion(false);
                throw loadError;
              }
              if(applied===false){
                if(promoted)finishSecondaryPlaylistPromotion(false);
                if(returned)finishPinnedPlaylistPromotion(false);
                return;
              }
              activeCuratedCatalogId=!item.remoteId&&item.id==='old-sid-collection-rico'
                ? item.id:null;
              activeRemixDraftId=pending?pending.id:null;
              activePublicPlaylist=!pending&&item.remoteId&&data.version===2?{
                remoteId:item.remoteId,name:chosen.name,createdBy:chosen.createdBy,
                tracks:chosen.tracks.map(remixCanonicalRef),
                test432ReadOnly:screenedPlaylist.hidden>0||
                  test432ScreenPlaylist(data,0).hidden>0,
                originalCount:data.tracks.length,
                dirtyOrder:!!(options&&options.previewData&&
                  remixTrackKeys(chosen.tracks)!==remixTrackKeys(data.tracks))
              }:null;
              activeSharePlaylistId=pending?'':(item.remoteId||item.id||'');
              renderLivePlaylist();
              // The original player owns only the active side. The inactive
              // side stays visible and can transfer control back at any time.
              ricoCurrentWindowSource=windowSource;
              if(promoted)finishSecondaryPlaylistPromotion(true);
              if(returned)finishPinnedPlaylistPromotion(true);
              selectedCommunityId=item.id||item.file;
              if(wantsKaraoke&&window.SpotySidKaraoke){
                // TEST390: Shared song links reuse the MIC's view switch.
                // Verify the actual loaded SID; a URL flag alone is never
                // sufficient to enter Karaoke. Audio continues normally.
                var chosenSid=player.sidList&&player.sidList[startAt];
                if(karaokeAvailableFor(chosenSid)){
                  window.SpotySidKaraoke.open(chosenSid,startAt);
                  showLivePlaylist(false);
                }
              }
              if(isStartup){
                // Save only successful automatic selections, so a failed load
                // never consumes a rotation slot.
                try{localStorage.setItem(COMMUNITY_STARTUP_LAST_KEY,communityItemOrderKey(item));}
                catch(storageError){console.warn('Community startup rotation cannot be saved',storageError);}
              }
              Array.prototype.forEach.call(communityItems.querySelectorAll('.rico-community-row'),function(other){
                other.classList.toggle('rico-community-selected',other===row);
              });
              if(isStartup) {
                // TEST51: AUTO loads music silently, without opening Choose A SID.
                // Keep RICO'S PLAYLISTS selected for the next explicit browser opening.
                showCommunity(true);
                if(player.dialogManager && player.dialogManager.dialogShown==='chooseSidDialog')
                  player.dialogManager.hideDialog('chooseSidDialog');
                // TEST25: actively attempt to start Web Audio at the 30-second mark.
                // Modern browsers can still require a real user gesture.
                if(!player.audioContext) player.initWebAudio();
                if(player.audioContext && player.audioContext.state === 'suspended') {
                  var resumed=player.audioContext.resume();
                  if(resumed && resumed.then) resumed.then(function() {
                    say('Playing first SID: '+data.name);
                  }).catch(function(error) {
                    console.warn('Automatic audio blocked by browser:',error);
                    say('First SID loaded. Click PLAY to enable audio in this browser.');
                  });
                } else {
                  say('Playing first SID: '+data.name);
                }
                if(player.audioContext && player.audioContext.state === 'suspended') {
                  // resume() may remain pending until the user clicks; make the fallback visible.
                  say('First SID loaded. If there is no sound, click PLAY once to enable audio.');
                }
              } else {
                // TEST315: explicit COMMUNITY PLAY now closes CHOOSE A SID.
                // The former showCommunity(false,'local') re-fetched the catalog
                // and left the browser open over the playing playlist.
                closeChooseAfterPlaylistPlay(true);
                if(isShared){
                  // Deep links load the first SID; a real gesture may still be
                  // required by the browser before Web Audio can be audible.
                  if(!player.audioContext)player.initWebAudio();
                  var blocked=player.audioContext&&
                    player.audioContext.state==='suspended';
                  if(blocked){
                    sharedAudioGesturePending=true;
                    $('#playButton').text('Play');
                    $('#ricoLiveStatus').text('Shared playlist ready. Click PLAY to enable audio.');
                  }else{
                    $('#ricoLiveStatus').text('Shared playlist loaded: '+data.name);
                  }
                }else{
                  sharedAudioGesturePending=false;
                  say('Community playlist loaded: '+data.name);
                }
              }
            } catch(error) {
              communityItems.setAttribute('data-error',error.message);
              say(error.message);
              if(isStartup) cancelStartupPlaylist();
            } finally {
              button.disabled=false;
              row.removeAttribute('aria-busy');
            }
          }
          row.addEventListener('click',function(event){
            if(event.target&&event.target.closest&&event.target.closest('button'))return;
            void openPlaylist(false,false,{browseOnly:true});
          });
          row.addEventListener('keydown',function(event){
            if(event.target!==row)return; // TEST116: keyboard actions on arrow buttons must not start playback.
            if(event.key==='Enter'||event.key===' ') {
              event.preventDefault();
              void openPlaylist(false,false,{browseOnly:true});
            }
          });
          button.addEventListener('click',function(event){
            event.stopPropagation();
            openPlaylist(false);
          });
          if(sharedRequestId&&!sharedRequestAttempted&&
             (item.remoteId===sharedRequestId||(!item.remoteId&&item.id===sharedRequestId)))
            sharedOpen=function(){
              return openPlaylist(false,true,{karaoke:sharedKaraokeRequested});
            };
          // Only published COMMUNITY playlists with playable SID tracks participate.
          // Nothing is shuffled or moved in the visible playlist or its track list.
          if(Number(item.tracks)>0)
            startupPlayable.push({key:communityItemOrderKey(item),row:row,play:function(){openPlaylist(true);}});
        });
        updateCatalogArrows();
        await renderLocalImportedCommunityRows();
        restorePinnedCommunityPositions();
        // Refresh ADD + TO options after the remote catalog arrives. Never
        // change playback or the currently selected editing draft.
        renderRemixes();
        if(sharedRequestId&&!sharedRequestAttempted){
          sharedRequestAttempted=true;
          if(sharedOpen)await sharedOpen();
          else $('#ricoLiveStatus').text('Shared playlist not found. Choose a public list from COMMUNITY.');
        }
        // TEST161: No automatic playlist selection or playback after loading
        // COMMUNITY PLAYLISTS. Tracks start only after the visitor selects PLAY.
      } catch(error){
        if(requestNumber===communityRequestNumber)
          communityItems.textContent='Could not load COMMUNITY PLAYLISTS: '+error.message;
        cancelStartupPlaylist();
      }
    }
    // TEST30: every Choose A SID opening returns to the RICO'S PLAYLISTS tab.
    // Only switch the visible catalog; do not change the loaded SID or playback.
    var chooseSidButton=document.getElementById('chooseSid');
    if(chooseSidButton) chooseSidButton.addEventListener('click',function(){
      showCommunity(true);
    });
    if(communityTab) communityTab.addEventListener('click',function(){showCommunity(true);});
    [['ricoDefaultTab','games']].forEach(function(choice) {
      var tab=document.getElementById(choice[0]);
      if(tab) tab.addEventListener('click',function(){
        cancelStartupPlaylist();
        showCommunity(false,choice[1]);
      });
    });

    // TEST78 — OUR COLLECTION: navigate collections first, then SID tracks.
    // Keep each saved local playlist intact (including repeated tracks).
    // Browser-only imports remain private; do not present them as published SIDs.
    (function initOurCollection(){
      var tab=document.getElementById('ricoOurCollectionTab');
      var panel=document.getElementById('ricoOurCollectionPanel');
      var items=document.getElementById('ricoOurItems');
      var search=document.getElementById('ricoOurSearch');
      var count=document.getElementById('ricoOurCount');
      var status=document.getElementById('ricoOurStatus');
      var reload=document.getElementById('ricoOurRefresh');
      if(!tab||!panel||!items||!search)return;
      var collections=[],request=0;
      ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
        search.addEventListener(type,function(event){event.stopPropagation();});
      });
      function addAction(row,text,handler){
        var button=document.createElement('button');
        button.type='button';button.textContent=text;
        button.addEventListener('click',function(event){event.stopPropagation();handler();});
        row.appendChild(button);return button;
      }
      // TEST79: collection rows use the exact Community LOAD workflow.
      // No nested tracks or individual PLAY buttons in this browser.
      function render(){
        items.textContent='';
        var query=search.value.toLocaleLowerCase().trim();
        var found=collections.filter(function(c){
          return !query||(c.name+' '+c.creator+' '+c.tracks.map(function(t){
            return t.title+' '+t.author+' '+t.file;
          }).join(' ')).toLocaleLowerCase().includes(query);
        });
        count.textContent=found.length+' COLLECTIONS';
        var fragment=document.createDocumentFragment();
        found.forEach(function(c){
          var row=document.createElement('div');
          row.className='rico-our-row rico-our-collection-row';
          row.setAttribute('role','listitem');
          var label=document.createElement('span');label.className='rico-our-label';
          var title=document.createElement('strong');title.textContent=c.name;
          var detail=document.createElement('small');
          detail.textContent='Collection by '+c.creator+' · '+
            (c.remote&&c.trackCount===null?'—':
              (c.remote?c.trackCount:c.tracks.length))+' SID'+
            (c.local?' · LOCAL ONLY':' · PUBLISHED');
          label.appendChild(title);label.appendChild(detail);row.appendChild(label);
          var load=addAction(row,'PLAY',async function(){
            load.disabled=true;
            try{
              var songs=c.tracks;
              if(c.remote){
                var response=await fetch(communityWriteApi+'/collections/'+encodeURIComponent(c.id));
                if(!response.ok)throw Error('Published collection unavailable.');
                var manifest=await response.json();
                if(!Array.isArray(manifest.tracks)||!manifest.tracks.length||
                   manifest.tracks.length>(c.id===NO_HVSC_COLLECTION_ID?2000:40))
                  throw Error('Invalid published collection.');
                if(c.id===NO_HVSC_COLLECTION_ID){
                  // TEST165: NO HVSC is a persistent asset archive, not a
                  // temporary v1 memory playlist. The v2 reference player
                  // also allows each archived SID to be sent to REMIX via +.
                  // Read persisted SID header credit before progressive playback.
                  // Metadata never changes the immutable asset or D1 ordering.
                  var artistBySidId=Object.create(null),metaBySidId=new Map();
                  try{
                    var metaResponse=await fetch(communityWriteApi+'/no-hvsc',{cache:'no-store'});
                    if(metaResponse.ok){
                      var metaCatalog=await metaResponse.json();
                      if(Array.isArray(metaCatalog.tracks))metaCatalog.tracks.forEach(function(t){
                        if(t&&/^[a-f0-9]{64}$/.test(t.sidId))metaBySidId.set(t.sidId,t);
                      });
                    }
                  }catch(metaError){console.warn('NO HVSC artist metadata unavailable',metaError);}
                  var refs=test432VisibleTracks(manifest.tracks).map(function(t){
                    if(!/^[0-9a-f]{64}$/.test(t.sidId)||!t.file)
                      throw Error('Invalid NO HVSC asset reference.');
                    var metadata=metaBySidId.get(t.sidId);
                    if(metadata&&metadata.author)artistBySidId[t.sidId]=metadata.author;
                    var name=(metadata&&metadata.title)||t.file;
                    // The raw PSID/RSID header remains immutable; the FIX tag
                    // is preserved in the archived filename and visible label.
                    if(metadata&&/_FIX\.sid$/i.test(metadata.file||''))
                      name+=' · FIX';
                    return {sidId:t.sidId,file:t.file,title:name,
                      author:(metadata&&metadata.author)||'Unknown'};
                  });
                  await loadStoredPlaylist({format:'ricos-sid-playlist',version:2,
                    name:c.name,createdBy:c.creator,tracks:refs},false);
                  activePublicCollection={id:c.id,name:c.name,creator:c.creator,
                    test432ReadOnly:manifest.tracks.length!==refs.length,
                    artistBySidId:artistBySidId,
                    originalTracks:refs.map(remixCanonicalRef),
                    tracks:refs.map(function(t,i){
                      return {sidId:t.sidId,file:t.file,originalIndex:i};
                    }),dirtyOrder:false};
                  renderLivePlaylist();
                  status.textContent='Loaded NO HVSC · '+refs.length+' SID.';
                  if(player.dialogManager&&player.dialogManager.dialogShown==='chooseSidDialog')
                    player.dialogManager.hideDialog('chooseSidDialog');
                  return;
                }
                songs=[];
                for(var track of manifest.tracks){
                  if(!/^[0-9a-f]{64}$/.test(track.sidId))throw Error('Invalid SID reference');
                  var fileResponse=await fetch(communityWriteApi+'/sid-assets/'+track.sidId);
                  if(!fileResponse.ok)throw Error('Missing SID asset: '+track.file);
                  var bytes=new Uint8Array(await fileResponse.arrayBuffer());
                  if(!parseSID(bytes,{name:track.file,size:bytes.length}))
                    throw Error('Invalid SID asset: '+track.file);
                  songs.push({file:track.file,sidBase64:encode(bytes)});
                }
              }
              await loadPlaylist({format:'ricos-sid-playlist',version:1,
                name:c.name,createdBy:c.creator,
                tracks:songs.map(function(t){return {file:t.file,sidBase64:t.sidBase64};})},0,false);
              // Reloaded remote collection is editable by order only: original SID bytes stay immutable.
              if(c.remote){
                activePublicCollection={id:c.id,name:c.name,creator:c.creator,
                  originalTracks:manifest.tracks.map(function(t){return {sidId:t.sidId,file:t.file};}),
                  tracks:manifest.tracks.map(function(t,i){
                    return {sidId:t.sidId,file:t.file,originalIndex:i};
                  }),dirtyOrder:false};
                renderLivePlaylist();
              }
              status.textContent='Loaded '+c.name+' · '+songs.length+' SID.';
              if(player.dialogManager&&player.dialogManager.dialogShown==='chooseSidDialog')
                player.dialogManager.hideDialog('chooseSidDialog');
            }catch(error){status.textContent='Unable to load collection: '+error.message;}
            finally{load.disabled=false;}
          });
          if(c.local&&c.id.startsWith('local-')){
            var remove=addAction(row,'DELETE',async function(){
              if(!window.confirm('Delete local collection "'+c.name+'" ('+c.tracks.length+
                ' SID) from this browser? This will not delete public collections or other playlists.'))return;
              remove.disabled=true;
              try{
                var storedId=c.id.slice('local-'.length);
                if(!storedId)throw Error('Invalid local collection ID.');
                // Delete only this saved local playlist record. Shared playback
                // buffers and all other collections remain untouched.
                await dbCall('readwrite',function(store){return store.delete(storedId);});
                if(currentId===storedId)currentId='';
                collections=collections.filter(function(other){return other.id!==c.id;});
                await refreshSaved();
                status.textContent='Deleted local collection: '+c.name+'.';
                render();
              }catch(error){
                status.textContent='Unable to delete collection: '+error.message;
              }finally{remove.disabled=false;}
            });
          }
          fragment.appendChild(row);
        });
        if(!found.length){
          var empty=document.createElement('div');empty.className='rico-our-row';
          empty.textContent='No collections match this search.';fragment.appendChild(empty);
        }
        items.appendChild(fragment);
      }
      async function inspectPlaylist(id,name,creator,tracks,local,updatedAt){
        if(!Array.isArray(tracks)||!tracks.length)return null;
        // Include locally saved v1 SID in the same temporary quarantine,
        // without removing any IndexedDB record or changing its bytes.
        var inspected=await Promise.all(tracks.map(async function(t){
          if(!t||typeof t.sidBase64!=='string')return null;
          try{
            var bytes=decode(t.sidBase64);
            if(window.crypto&&window.crypto.subtle&&
               TEST432_WITHDRAWN_NO_HVSC.has(await binarySidHash(bytes)))
              return null;
            var parsed=parseSID(bytes,{name:t.file||'track.sid',size:bytes.length});
            if(!parsed)return null;
            return {file:t.file||'track.sid',sidBase64:t.sidBase64,
              title:parsed.name||t.file||'Untitled SID',author:parsed.author||'Unknown'};
          }catch(e){
            console.warn('Skipped invalid SID in collection '+name,e);
            return null;
          }
        }));
        var valid=inspected.filter(Boolean);
        return valid.length?{id:id,name:name,creator:creator||'Unknown',
          tracks:valid,local:local,updatedAt:updatedAt||''}:null;
      }
      async function loadCatalog(){
        var serial=++request;status.textContent='Loading collections...';
        try{
          var result=[];
          // TEST81: show only collections explicitly saved through IMPORT SID.
          // RICO remains available as a historical Community Playlist, not
          // auto-inserted into OUR COLLECTION.
          // Public contributed collections are independent of HVSC and the
          // original immutable RICO curated playlist.
          try{
            var remoteResponse=await fetch(communityWriteApi+'/collections',{cache:'no-store'});
            if(remoteResponse.ok){
              var published=await remoteResponse.json();
              if(Array.isArray(published.collections)){
                published.collections.forEach(function(c){
                  if(c&&typeof c.id==='string'&&typeof c.name==='string')
                    result.push({id:c.id,name:c.name,creator:c.createdBy||'Unknown',
                      tracks:[],trackCount:Number(c.tracks)||0,local:false,remote:true,updatedAt:''});
                });
              }
            }
          }catch(error){console.warn('Published SID collections unavailable',error);}
          // TEST432: remote collection indexes contain 120 D1 records, but only
          // the surviving SID may appear in OUR COLLECTION counts or searches.
          var noHvscRow=result.find(function(c){
            return c.remote&&c.id===NO_HVSC_COLLECTION_ID;
          });
          if(noHvscRow){
            noHvscRow.trackCount=null; // Do not display the stale D1 count.
            try{
              var metaResponse=await fetch(communityWriteApi+'/no-hvsc',
                {cache:'no-store'});
              if(!metaResponse.ok)throw Error('NO HVSC metadata unavailable');
              var metaCatalog=await metaResponse.json();
              if(!metaCatalog||!Array.isArray(metaCatalog.tracks))
                throw Error('Invalid NO HVSC metadata');
              var available=test432VisibleTracks(metaCatalog.tracks);
              noHvscRow.tracks=available.map(function(t){
                return {sidId:t.sidId,file:t.file,title:t.title||t.file,
                  author:t.author||''};
              });
              noHvscRow.trackCount=available.length;
            }catch(error){
              console.warn('TEST432: filtered NO HVSC search deferred',error);
            }
          }
          var saved=await dbCall('readonly',function(store){return store.getAll();});
          for(var list of saved){
            if(list&&list.version===1&&Array.isArray(list.tracks)){
              var entry=await inspectPlaylist('local-'+list.id,list.name||'IMPORT SID',
                list.createdBy||'Unknown',list.tracks,true,list.updatedAt||list.createdAt);
              if(entry)result.push(entry);
            }
          }
          result.sort(function(a,b){
            if(a.local!==b.local)return a.local?-1:1;
            return String(b.updatedAt||'').localeCompare(String(a.updatedAt||''));
          });
          if(serial!==request)return;
          collections=result;
          status.textContent=result.length+' collections available. Local imports stay private until PUBLISH succeeds.';
          render();
        }catch(error){
          if(serial===request)status.textContent='Collection unavailable: '+error.message;
        }
      }
      function openOurCollection(){
        cancelStartupPlaylist();
        browserTab='ours';communityActive=false;
        var dialog=document.getElementById('chooseSidDialog');
        if(dialog){
          dialog.classList.remove('rico-view-community','rico-view-games','rico-view-local','rico-view-hvsc','rico-view-library','rico-view-ours');
          dialog.classList.add('rico-view-ours');
        }
        if(communityPanel)communityPanel.style.display='none';
        if(localPanel)localPanel.style.display='none';
        if(hvscPanel)hvscPanel.style.display='none';
        if(libraryPanel)libraryPanel.style.display='none';
        panel.style.display='block';refreshTabs();loadCatalog();
      }
      Array.prototype.forEach.call(document.querySelectorAll('#ricoListTabs button:not(#ricoOurCollectionTab)'),function(other){
        other.addEventListener('click',function(){panel.style.display='none';},{capture:true});
      });
      tab.addEventListener('click',openOurCollection);
      reload.addEventListener('click',loadCatalog);
      search.addEventListener('input',render);
    })();

    // TEST56: browse the immutable HVSC library, loading one pack on demand.
    // The browser never changes source rankings or saved personal playlists.
    (function initHVSCBrowser(){
      var tab=document.getElementById('ricoLibraryTab');
      var panel=libraryPanel;
      if(!tab||!panel)return;
      var shelvesEl=document.getElementById('ricoLibraryShelves');
      var sectionsEl=document.getElementById('ricoLibrarySections');
      var songsEl=document.getElementById('ricoLibrarySongs');
      var searchEl=document.getElementById('ricoLibrarySearch');
      // TEST58: legacy sidPlayer intercepts window mousedown and space keyup.
      // Keep the keyboard search editable and prevent typing from triggering playback.
      ['mousedown','mouseup','pointerdown','pointerup','click','dblclick'].forEach(function(type){
        searchEl.addEventListener(type,function(event){event.stopPropagation();});
      });
      ['keydown','keyup','keypress'].forEach(function(type){
        searchEl.addEventListener(type,function(event){event.stopPropagation();});
      });

      var draftItemsEl=document.getElementById('ricoLibraryDraftItems');
      var draftCountEl=document.getElementById('ricoDraftCount');
      var draftNameEl=document.getElementById('ricoLibraryListName');
      var draftCreatorEl=document.getElementById('ricoLibraryCreator');
      var addAllButton=document.getElementById('ricoLibraryAddAll');
      var saveDraftButton=document.getElementById('ricoLibrarySaveList');
      var newDraftButton=document.getElementById('ricoLibraryNewList');
      var draft=[],draftId='',draftBusy=false,draftBytes=0;
      // Original SID player suppresses mousedown and handles the space bar.
      ['mousedown','mouseup','pointerdown','pointerup','click','dblclick','keydown','keyup','keypress'].forEach(function(type){
        draftNameEl.addEventListener(type,function(event){event.stopPropagation();});
        draftCreatorEl.addEventListener(type,function(event){event.stopPropagation();});
      });
      var statusEl=document.getElementById('ricoLibraryStatus');
      var manifest=null, category='musicians', shelf='', shelfData=null, selected=null, token=0;
      var shelfCache={},packCache=new Map();
      function status(message){statusEl.textContent=message;}
      async function getManifest(){
        if(manifest)return manifest;
        var res=await fetch('library/index.json',{cache:'no-store'});
        if(!res.ok)throw Error('Library not published yet. GitHub build pending ('+res.status+').');
        var json=await res.json();
        if(json.format!=='ricos-hvsc-library'||!json.categories)throw Error('Invalid library index.');
        manifest=json;return json;
      }
      // TEST179: independent read-only GROUPS index. Load only after
      // the user chooses GROUPS; don't change the original HVSC manifest.
      async function getGroupManifest(){
        var lib=await getManifest();
        if(lib.categories.groups)return lib;
        var response=await fetch('library/groups/index.json',{cache:'no-store'});
        if(!response.ok)throw Error('GROUPS index unavailable ('+response.status+').');
        var data=await response.json();
        if(data.format!=='ricos-hvsc-groups'||!data.groups||
           !Array.isArray(data.groups.shelves))throw Error('Invalid GROUPS index.');
        lib.categories.groups=data.groups;
        return lib;
      }
      function makeButton(label,onClick,cls){
        var b=document.createElement('button');b.type='button';b.textContent=label;
        if(cls)b.className=cls;
        b.addEventListener('click',onClick);return b;
      }
      function renderShelves(){
        shelvesEl.textContent='';
        var info=manifest.categories[category];
        document.getElementById('ricoLibraryIntro').textContent=category==='groups'
          ?'GROUPS · '+info.totalGroups.toLocaleString()+' groups · '+info.count.toLocaleString()+' SID · HVSC + CSDb'
          :category.toUpperCase()+' · '+info.count.toLocaleString()+' SID · HVSC '+(manifest.source||'');
        document.getElementById('ricoLibraryMusicians').classList.toggle('rico-selected-tab',category==='musicians');
        document.getElementById('ricoLibraryDemos').classList.toggle('rico-selected-tab',category==='demos');
        document.getElementById('ricoLibraryGroups').classList.toggle('rico-selected-tab',category==='groups');
        addAllButton.textContent=category==='groups'?'ADD ALL FROM GROUP':'ADD ALL FROM ARTIST';
        info.shelves.forEach(function(item){
          var b=makeButton(item.name,()=>openShelf(item),'rico-library-shelf');
          if(shelf===item.name)b.classList.add('rico-selected-tab');
          shelvesEl.appendChild(b);
        });
      }
      async function openShelf(item, preserveSearch){
        var request=++token;
        shelf=item.name;selected=null;shelfData=null;
        sectionsEl.textContent='';songsEl.textContent='';
        renderShelves();status('Loading '+category.toUpperCase()+' / '+shelf+'...');
        try{
          var data=shelfCache[item.file];
          if(!data){
            var res=await fetch(item.file, category==='groups'?{cache:'no-store'}:undefined);
            if(!res.ok)throw Error('Shelf unavailable ('+res.status+').');
            data=await res.json();shelfCache[item.file]=data;
          }
          if(request!==token)return;
          shelfData=data;if(!preserveSearch)searchEl.value='';
          renderSections();
        }catch(e){if(request===token)status(e.message);}
      }
      // TEST57: show every artist and SID in a selected HVSC shelf, with independent scrolling.
      function renderSections(){
        if(!shelfData)return;
        var q=searchEl.value.trim().toLocaleLowerCase();
        var matches=shelfData.sections.filter(function(g){
          return category==='groups' ? (!q||g.name.toLocaleLowerCase().startsWith(q)) : (!q||g.name.toLocaleLowerCase().includes(q)||g.tracks.some(x=>(x.title+' '+x.author+' '+x.file).toLocaleLowerCase().includes(q)));
        });
        var previousScroll=sectionsEl.scrollTop;
        sectionsEl.textContent='';
        if(!matches.length){selected=null;songsEl.textContent='No matches.';status(category==='groups'?'No matching groups.':'No matching musicians or tracks.');return;}
        if(!selected||!matches.includes(selected)){selected=matches[0];}
        matches.forEach(function(section){
          var b=makeButton(section.name+' ('+section.tracks.length+')',function(){
            selected=section;renderSections();
          },'rico-library-section');
          if(selected===section)b.classList.add('rico-selected-tab');
          sectionsEl.appendChild(b);
        });
        sectionsEl.scrollTop=previousScroll;
        renderSongs();
        status(matches.length+(category==='groups'?' groups':' sections')+' available · '+selected.tracks.length+' SID in '+selected.name+'.');
      }
      function filteredTracks(){
        if(!selected)return [];
        var q=searchEl.value.trim().toLocaleLowerCase();
        return selected.tracks.filter(function(track){
          return !q||selected.name.toLocaleLowerCase().includes(q)||
            (track.title+' '+track.author+' '+track.file).toLocaleLowerCase().includes(q);
        });
      }
      function trackKey(section,track){return (track.pack||section.pack)+'::'+track.file;}
      function renderDraft(){
        draftCountEl.textContent='('+draft.length+' SID)';
        draftItemsEl.textContent='';
        draft.forEach(function(item,index){
          var row=document.createElement('div');
          row.className='rico-library-draft-row';
          var label=document.createElement('span');
          label.textContent=item.entry.name+' — '+formatArtistCredit(item.entry.author);
          var remove=makeButton('×',function(){
            if(draftBusy)return;
            var at=draft.indexOf(item);
            if(at<0)return;
            draft.splice(at,1);draftBytes-=item.entry.localBytes.length;
            renderDraft();status('Removed from MY PLAYLIST · '+draft.length+' SID.');
          },'rico-library-draft-remove');
          remove.setAttribute('aria-label','Remove '+item.entry.name);
          row.appendChild(label);row.appendChild(remove);draftItemsEl.appendChild(row);
        });
        saveDraftButton.disabled=draftBusy||!draft.length;
        addAllButton.disabled=draftBusy||!selected;
        newDraftButton.disabled=draftBusy;
      }
      async function getZip(sourcePack){
        if(typeof JSZip==='undefined')throw Error('ZIP decoder unavailable; reload page.');
        var promise=packCache.get(sourcePack);
        if(!promise){
          promise=(async function(){
            var response=await fetch(hvscArchiveUrl(sourcePack));
            if(!response.ok)throw Error('SID pack unavailable ('+response.status+').');
            return JSZip.loadAsync(await response.arrayBuffer());
          })();
          packCache.set(sourcePack,promise);
          if(packCache.size>3)packCache.delete(packCache.keys().next().value);
        }
        try{return await promise;}
        catch(error){packCache.delete(sourcePack);throw error;}
      }
      async function addTrack(section,track){
        var key=trackKey(section,track);
        if(draft.some(function(item){return item.key===key;}))return false;
        if(draft.length>=2000)throw Error('Playlist limit: 2000 SID.');
        if(draftBytes+track.bytes>64*1024*1024)throw Error('Playlist limit: 64 MB.');
        var zip=await getZip(track.pack||section.pack);
        var file=zip.file(track.file);
        if(!file)throw Error('SID missing from pack: '+track.file);
        var bytes=await file.async('uint8array');
        if(draftBytes+bytes.length>64*1024*1024)throw Error('Playlist limit: 64 MB.');
        var entry=parseSID(bytes,{name:track.file,size:bytes.length});
        if(!entry)throw Error('Invalid SID: '+track.file);
        normalizeUctumiListDisplay(entry,{pack:track.pack||section.pack,file:track.file});
        draft.push({key:key,entry:entry,pack:track.pack||section.pack,file:track.file});
        draftBytes+=bytes.length;
        return true;
      }
      async function addSelection(section,tracks){
        if(draftBusy)return;
        draftBusy=true;renderDraft();
        var added=0,duplicates=0,failed=0;
        try{
          for(var n=0;n<tracks.length;n++){
            if(n%20===0)status('Adding to MY PLAYLIST: '+n+' / '+tracks.length+'...');
            try{
              if(await addTrack(section,tracks[n]))added++;
              else duplicates++;
            }catch(error){
              failed++;
              console.warn('Could not add SID',tracks[n].file,error);
              if(/limit/i.test(error.message))throw error;
            }
          }
          status('MY PLAYLIST: '+added+' added, '+duplicates+' already present'+(failed?', '+failed+' unavailable':'')+'. Playback unchanged.');
        }catch(error){status(error.message+' · '+added+' SID added before stopping.');}
        finally{draftBusy=false;renderSongs();}
      }
      // TEST383: opening an artist's NAME only browses songs.
      // PLAY FIRST plays from its first SID, while PLAY beside a song
      // starts at exactly that song within the artist's existing SID order.
      async function playArtistSong(track,openKaraoke){
        var section=selected;
        if(!section||!track)return;
        var position=section.tracks.indexOf(track);
        if(position<0)return;
        var ref={pack:track.pack||section.pack,file:track.file};
        if(openKaraoke&&!karaokeAvailableFor(track,ref))return;
        var refs=section.tracks.map(function(song){
          return {pack:song.pack||section.pack,file:song.file,
            title:song.title||song.file,author:song.author||section.name};
        });
        var playlist={format:'ricos-sid-playlist',version:2,
          name:section.name,createdBy:'HVSC · '+section.name,tracks:refs};
        status('PLAY '+(track.title||track.file)+'…');
        try{
          var applied=await loadStoredPlaylist(playlist,false,null,position);
          if(applied===false)return;
          closeChooseAfterPlaylistPlay(true);
          status('Playing '+(track.title||track.file)+' · '+(position+1)+' / '+refs.length);
          if(openKaraoke&&window.SpotySidKaraoke){
            var playing=(player.sidList||[])[position]||track;
            window.SpotySidKaraoke.open(playing,position);
          }
        }catch(error){status('SID unavailable: '+error.message);}
      }
      function handheldMicSVG(){
        return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+
          '<path d="M15.2 3.7a4.2 4.2 0 0 1 5.1 6.6l-2.5 2.5-6.1-6.1z"></path>'+
          '<path d="m11.7 6.7-2 2 5.8 5.8 2.3-1.7M10.2 8.9 4.5 18.2l1.7 1.7 9.2-5.7M3.5 20.6l2.1-2.1"></path>'+
          '</svg>';
      }
      function renderSongs(){
        songsEl.textContent='';
        if(!selected){renderDraft();return;}
        var heading=document.createElement('div');
        heading.className='rico-library-heading';
        var artistName=document.createElement('strong');
        artistName.textContent=selected.name+' · '+selected.tracks.length+' SID';
        heading.appendChild(artistName);
        var playFirst=makeButton('PLAY',function(){
          if(selected&&selected.tracks.length)void playArtistSong(selected.tracks[0],false);
        },'rico-library-play-first');
        playFirst.title='Play artist from first song';
        playFirst.setAttribute('aria-label','Play '+selected.name+' from first song');
        heading.appendChild(playFirst);
        songsEl.appendChild(heading);
        filteredTracks().forEach(function(track){
          var key=trackKey(selected,track);
          var row=document.createElement('div');
          row.className='rico-library-track-with-actions';
          if(draft.some(function(item){return item.key===key;}))
            row.classList.add('rico-draft-added');
          var title=document.createElement('span');
          title.className='rico-library-track-name';
          title.textContent=(track.title||track.file)+
            (track.author?' — '+formatArtistCredit(track.author):'');
          row.appendChild(title);
          var actions=document.createElement('span');
          actions.className='rico-library-track-actions';
          var play=makeButton('PLAY',function(){
            void playArtistSong(track,false);
          },'rico-library-play');
          play.setAttribute('aria-label','Play '+(track.title||track.file));
          actions.appendChild(play);
          var add=makeButton('+',function(){
            void addSelection(selected,[track]);
          },'rico-library-add');
          add.title='Add to MY PLAYLIST without playback';
          add.setAttribute('aria-label','Add '+(track.title||track.file)+' to MY PLAYLIST');
          actions.appendChild(add);
          // Do not show disabled microphones or reserve empty 26px slots.
          var ref={pack:track.pack||selected.pack,file:track.file};
          if(karaokeAvailableFor(track,ref)){
            var mic=makeButton('',function(){
              void playArtistSong(track,true);
            },'rico-library-karaoke-mic');
            mic.innerHTML=handheldMicSVG();
            mic.title='Play Karaoke from 00:00';
            mic.setAttribute('aria-label','Play Karaoke '+(track.title||track.file));
            actions.appendChild(mic);
          }
          row.appendChild(actions);songsEl.appendChild(row);
        });
        renderDraft();
      }
      addAllButton.addEventListener('click',function(){
        if(!selected)return;
        addSelection(selected,filteredTracks());
      });
      newDraftButton.addEventListener('click',function(){
        if(draftBusy)return;
        if(draft.length&&!window.confirm('Start a new empty MY PLAYLIST? Unsaved selections will be cleared.'))return;
        draft=[];draftBytes=0;draftId='';draftNameEl.value='My SID Playlist';
        renderDraft();status('New empty MY PLAYLIST. Playback unchanged.');
      });
      saveDraftButton.addEventListener('click',async function(){
        if(draftBusy||!draft.length)return;
        var title=draftNameEl.value.trim();
        if(!title){status('Enter a playlist name first.');draftNameEl.focus();return;}
        var creator=draftCreatorEl.value.trim();
        if(!creator){status('Enter your nickname in Playlist by before saving.');draftCreatorEl.focus();return;}
        try{await ensureBetaServerReady();}
        catch(error){status(error.message);return;}
        var betaKey=promptBetaKey();
        if(betaKey===null||!betaKey){status('Publication cancelled. Your playlist remains in MY PLAYLIST.');return;}
        draftBusy=true;renderDraft();
        try{
          var data={format:'ricos-sid-playlist',version:2,name:title,createdBy:creator.slice(0,60),
            createdAt:new Date().toISOString(),
            tracks:draft.map(function(item){
              return {pack:item.pack,file:item.file};
            })};
          var publishResponse=await fetch(communityApiBase+'/playlists',{
            method:'POST',
            headers:{'Content-Type':'application/json','X-Beta-Key':betaKey},
            body:JSON.stringify(data)
          });
          var receipt=await publishResponse.json();
          if(!publishResponse.ok||!receipt.id)
            throw Error(receipt.error||'Publication failed or returned no playlist ID.');
          draftId=receipt.id;
          // TEST246: publication is already complete here. Failed validation
          // or shared-order promotion must never trigger another POST.
          var firstInCommunity=false;
          try{
            await verifyRemoteOrder(communityApiBase+'/playlists/'+encodeURIComponent(draftId),
              data.tracks.map(remixCanonicalRef),'playlist');
            if(typeof window.ricoPromoteNewCommunityPlaylist==='function')
              firstInCommunity=await window.ricoPromoteNewCommunityPlaylist(draftId,betaKey);
          }catch(orderError){
            console.warn('Playlist published but order confirmation is pending:',orderError);
          }
          status('PUBLISHED for everyone: '+title+' — Playlist by '+creator+
            ' · '+data.tracks.length+' SID'+
            (firstInCommunity?' · FIRST IN COMMUNITY':' · COMMUNITY ORDER PENDING'));
          say('Published: '+title+' — Playlist by '+creator+'.');
          await loadCommunityCatalog();
        }catch(error){status('Could not save: '+error.message);}
        finally{draftBusy=false;renderDraft();}
      });
      renderDraft();
      async function openLibrary(){
        cancelStartupPlaylist();
        browserTab='library';communityActive=false;
        var dialog=document.getElementById('chooseSidDialog');
        if(dialog){dialog.classList.remove('rico-view-community','rico-view-games','rico-view-local','rico-view-hvsc','rico-view-library','rico-view-ours');dialog.classList.add('rico-view-library');}
        if(communityPanel)communityPanel.style.display='none';
        if(localPanel)localPanel.style.display='none';
        if(hvscPanel)hvscPanel.style.display='none';
        panel.style.display='block';refreshTabs();
        try {
          if(category==='groups')await getGroupManifest();
          else await getManifest();
          renderShelves();
          var list=manifest.categories[category].shelves;
          var next=list.find(x=>x.name===shelf)||list[0];
          if(next)await openShelf(next);
        }catch(e){status(e.message);}
      }
      document.getElementById('ricoLibraryMusicians').addEventListener('click',function(){category='musicians';shelf='';openLibrary();});
      document.getElementById('ricoLibraryDemos').addEventListener('click',function(){category='demos';shelf='';openLibrary();});
      document.getElementById('ricoLibraryGroups').addEventListener('click',function(){category='groups';shelf='';openLibrary();});
      // TEST180: navigate the GROUPS alphabet directly while typing.
      searchEl.addEventListener('input',function(){
        if(category!=='groups'){renderSections();return;}
        var q=searchEl.value.trim().toLocaleLowerCase();
        if(!q){renderSections();return;}
        var first=q.charAt(0).toUpperCase();
        var letter=/[A-Z]/.test(first)?first:'0-9';
        var item=manifest&&manifest.categories.groups&&manifest.categories.groups.shelves.find(function(s){return s.name===letter;});
        if(item&&item.name!==shelf){openShelf(item,true);return;}
        renderSections();
      });
      tab.addEventListener('click',openLibrary);
    })();

    refreshSaved().catch(function(error){say('Local saving unavailable: '+error.message);});
    showCommunity(true); // TEST22: startup shows RICO'S PLAYLISTS, not the game list.
  })();

  refreshTabs();
  player.initFileSelection();
  showLivePlaylist(true); // TEST21: initial playlist visible and button marked ON.
})();

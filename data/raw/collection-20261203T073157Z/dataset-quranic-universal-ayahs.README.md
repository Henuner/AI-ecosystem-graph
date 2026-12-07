---
license: other
license_name: qua-dataset-1.0
license_link: https://github.com/QUD-Technologies/quranic-universal-audio/blob/main/LICENSE
extra_gated_heading: Request access under the QUA Dataset License 1.0
extra_gated_prompt: |
  Access requires agreeing to the **QUA Dataset License 1.0** (QUD Technologies). In short:

  - **Free feature, free app.** Anything built on this data, directly or through a model trained, tuned or benchmarked on it, must be fully available to every user at no charge: no paywall, paid tier or rationing, in an app that is free to get. Other features may be paid. Ads may not interrupt or block the recitation.
  - **Get it only from QUA; don't sell or republish it**, raw or converted. Models may be published, under this license only.
  - **Declare and credit.** Published models and datasets state they used QUA. Credit QUD Technologies - Quranic Universal Audio.

extra_gated_fields:
  What will you use it for?:
    type: select
    options:
      - Recitation app or website (highlighting, playback, memorisation)
      - Training or evaluating a model
      - Research or study
      - label: Other
        value: other
  App, project or organisation (name or link): text
  I agree to the QUA Dataset License: checkbox
extra_gated_button_content: Request access
task_categories:
- automatic-speech-recognition
language:
- ar
tags:
- quran
- forced-alignment
- word-timestamps
- letter-timestamps
- audio-segmentation
- asr
pretty_name: Qur'anic Universal Ayahs
size_categories:
- 100K<n<1M
configs:
- config_name: abdul_hamid_ghraio_2025_yt
  data_files:
  - split: train
    path: hafs_an_asim/abdul_hamid_ghraio_2025_yt-*
- config_name: abdul_hamid_ghraio_2026_yt
  data_files:
  - split: train
    path: hafs_an_asim/abdul_hamid_ghraio_2026_yt-*
- config_name: abdul_munim_al_behairy_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdul_munim_al_behairy_way2quran-*
- config_name: abdulaziz_al_ahmed_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_al_ahmed_mp3quran-*
- config_name: abdulaziz_al_mukhaimer_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_al_mukhaimer_way2quran-*
- config_name: abdulaziz_al_turki_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_al_turki_mp3quran-*
- config_name: abdulaziz_al_turki_yt
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_al_turki_yt-*
- config_name: abdulaziz_az_zahrani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_az_zahrani_mp3quran-*
- config_name: abdulaziz_okasha_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulaziz_okasha_way2quran-*
- config_name: abdulbadi_ghailan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulbadi_ghailan_mp3quran-*
- config_name: abdulbari_ath_thubaity_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulbari_ath_thubaity_mp3quran-*
- config_name: abdulbari_mohammed_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulbari_mohammed_mp3quran-*
- config_name: abdulbasit_abdulsamad_mujawwad_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/abdulbasit_abdulsamad_mujawwad_tarteel-*
- config_name: abdulbasit_abdulsamad_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/abdulbasit_abdulsamad_tarteel-*
- config_name: abdulelah_bin_aoun_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulelah_bin_aoun_mp3quran-*
- config_name: abdulhadi_kanakeri_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulhadi_kanakeri_mp3quran-*
- config_name: abdulhaleem_hussain_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulhaleem_hussain_way2quran-*
- config_name: abdulkareem_al_hazmi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulkareem_al_hazmi_mp3quran-*
- config_name: abdullah_abdal_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_abdal_mp3quran-*
- config_name: abdullah_abdul_fattah_barakat_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_abdul_fattah_barakat_way2quran-*
- config_name: abdullah_al_buaijan_2025_yt
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_buaijan_2025_yt-*
- config_name: abdullah_al_buaijan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_buaijan_mp3quran-*
- config_name: abdullah_al_juhani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_juhani_mp3quran-*
- config_name: abdullah_al_kandari_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_kandari_mp3quran-*
- config_name: abdullah_al_khalaf_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_khalaf_mp3quran-*
- config_name: abdullah_al_mattrod_qdc
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_mattrod_qdc-*
- config_name: abdullah_al_mousa_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_mousa_mp3quran-*
- config_name: abdullah_al_qarafi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_al_qarafi_mp3quran-*
- config_name: abdullah_ali_jabir_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_ali_jabir_mp3quran-*
- config_name: abdullah_basfar_qdc
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_basfar_qdc-*
- config_name: abdullah_ghailan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_ghailan_mp3quran-*
- config_name: abdullah_kamel_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_kamel_way2quran-*
- config_name: abdullah_khayat_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdullah_khayat_mp3quran-*
- config_name: abdulmalik_al_masry_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulmalik_al_masry_way2quran-*
- config_name: abdulmohsin_al_harthy_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulmohsin_al_harthy_mp3quran-*
- config_name: abdulmohsin_al_obaikan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulmohsin_al_obaikan_mp3quran-*
- config_name: abdulmohsin_al_qasim_qdc
  data_files:
  - split: train
    path: hafs_an_asim/abdulmohsin_al_qasim_qdc-*
- config_name: abdulrahman_al_badr_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_badr_mp3quran-*
- config_name: abdulrahman_al_juraidhi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_juraidhi_way2quran-*
- config_name: abdulrahman_al_majed_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_majed_mp3quran-*
- config_name: abdulrahman_al_oosi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_oosi_mp3quran-*
- config_name: abdulrahman_al_shahat_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_shahat_mp3quran-*
- config_name: abdulrahman_al_sudais_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_sudais_tarteel-*
- config_name: abdulrahman_al_sudais_yt
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_al_sudais_yt-*
- config_name: abdulrahman_az_zawawi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulrahman_az_zawawi_way2quran-*
- config_name: abdulwadood_haneef_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulwadood_haneef_mp3quran-*
- config_name: abdulwali_al_arkani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/abdulwali_al_arkani_mp3quran-*
- config_name: abdur_rashid_sufi_qdc
  data_files:
  - split: train
    path: hafs_an_asim/abdur_rashid_sufi_qdc-*
- config_name: abu_bakr_al_shatri_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/abu_bakr_al_shatri_tarteel-*
- config_name: adel_al_kalbani_qdc
  data_files:
  - split: train
    path: hafs_an_asim/adel_al_kalbani_qdc-*
- config_name: adel_al_karbalaei_archive_v2
  data_files:
  - split: train
    path: hafs_an_asim/adel_al_karbalaei_archive_v2-*
- config_name: adel_rayan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/adel_rayan_mp3quran-*
- config_name: ahed_zaino_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ahed_zaino_way2quran-*
- config_name: ahmad_naseem_ali_ahmad_2019_yt
  data_files:
  - split: train
    path: hafs_an_asim/ahmad_naseem_ali_ahmad_2019_yt-*
- config_name: ahmed_abdurahman_darar_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_abdurahman_darar_tvquran-*
- config_name: ahmed_al_ajmi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_ajmi_mp3quran-*
- config_name: ahmed_al_ajmi_qdc
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_ajmi_qdc-*
- config_name: ahmed_al_hawashi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_hawashi_mp3quran-*
- config_name: ahmed_al_nufais_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_nufais_mp3quran-*
- config_name: ahmed_al_nufais_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_nufais_tarteel-*
- config_name: ahmed_al_swailem_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_al_swailem_mp3quran-*
- config_name: ahmed_ali_al_hudhaifi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_ali_al_hudhaifi_way2quran-*
- config_name: ahmed_amer_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_amer_tvquran-*
- config_name: ahmed_ar_ruzaiqi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_ar_ruzaiqi_way2quran-*
- config_name: ahmed_deban_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_deban_mp3quran-*
- config_name: ahmed_galal_al_shalabi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_galal_al_shalabi_way2quran-*
- config_name: ahmed_issa_al_maasaraawi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_issa_al_maasaraawi_mp3quran-*
- config_name: ahmed_kaseb_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_kaseb_way2quran-*
- config_name: ahmed_khader_al_trabulsi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_khader_al_trabulsi_mp3quran-*
- config_name: ahmed_nasr_archive
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_nasr_archive-*
- config_name: ahmed_nuayna_qdc
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_nuayna_qdc-*
- config_name: ahmed_saber_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_saber_mp3quran-*
- config_name: ahmed_saud_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_saud_mp3quran-*
- config_name: ahmed_shaheen_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_shaheen_mp3quran-*
- config_name: ahmed_talib_bin_humaid_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ahmed_talib_bin_humaid_mp3quran-*
- config_name: akram_al_alaqmi_qdc
  data_files:
  - split: train
    path: hafs_an_asim/akram_al_alaqmi_qdc-*
- config_name: al_hussayni_al_azazy_kids_qdc
  data_files:
  - split: train
    path: hafs_an_asim/al_hussayni_al_azazy_kids_qdc-*
- config_name: alaa_aqel_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/alaa_aqel_way2quran-*
- config_name: ali_al_huthaifi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ali_al_huthaifi_mp3quran-*
- config_name: ali_hajjaj_al_souasi_qdc
  data_files:
  - split: train
    path: hafs_an_asim/ali_hajjaj_al_souasi_qdc-*
- config_name: alijon_qari_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/alijon_qari_mp3quran-*
- config_name: alzain_mohammed_ahmed_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/alzain_mohammed_ahmed_mp3quran-*
- config_name: anas_al_emadi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/anas_al_emadi_mp3quran-*
- config_name: anas_almiman_yt
  data_files:
  - split: train
    path: hafs_an_asim/anas_almiman_yt-*
- config_name: asim_al_luhaidan_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/asim_al_luhaidan_way2quran-*
- config_name: ayman_swed_muallim_yt
  data_files:
  - split: train
    path: hafs_an_asim/ayman_swed_muallim_yt-*
- config_name: aziz_alili_qdc
  data_files:
  - split: train
    path: hafs_an_asim/aziz_alili_qdc-*
- config_name: badr_al_turki_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/badr_al_turki_mp3quran-*
- config_name: badr_al_turki_yt
  data_files:
  - split: train
    path: hafs_an_asim/badr_al_turki_yt-*
- config_name: bandar_baleela_qdc
  data_files:
  - split: train
    path: hafs_an_asim/bandar_baleela_qdc-*
- config_name: bilal_ataki_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/bilal_ataki_way2quran-*
- config_name: dawood_hamza_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/dawood_hamza_mp3quran-*
- config_name: fahad_al_mutairi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/fahad_al_mutairi_way2quran-*
- config_name: faisal_al_hajry_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/faisal_al_hajry_mp3quran-*
- config_name: fares_abbad_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/fares_abbad_mp3quran-*
- config_name: fatih_seferagic_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/fatih_seferagic_way2quran-*
- config_name: fouad_al_khamri_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/fouad_al_khamri_mp3quran-*
- config_name: ghassan_al_shorbagi_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/ghassan_al_shorbagi_tvquran-*
- config_name: hady_toure_qdc
  data_files:
  - split: train
    path: hafs_an_asim/hady_toure_qdc-*
- config_name: haitham_al_dukhain_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/haitham_al_dukhain_mp3quran-*
- config_name: hamad_sinan_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/hamad_sinan_way2quran-*
- config_name: hamdi_abu_al_dahab_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/hamdi_abu_al_dahab_way2quran-*
- config_name: hani_al_rifai_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/hani_al_rifai_mp3quran-*
- config_name: hani_al_rifai_qdc_128k
  data_files:
  - split: train
    path: hafs_an_asim/hani_al_rifai_qdc_128k-*
- config_name: hani_al_rifai_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/hani_al_rifai_tvquran-*
- config_name: hashim_abu_dalal_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/hashim_abu_dalal_mp3quran-*
- config_name: hassan_al_daghriri_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/hassan_al_daghriri_mp3quran-*
- config_name: hassan_mohammed_saleh_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/hassan_mohammed_saleh_way2quran-*
- config_name: hassan_saleh_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/hassan_saleh_mp3quran-*
- config_name: hatem_fareed_al_waer_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/hatem_fareed_al_waer_mp3quran-*
- config_name: ibrahim_al_akhdar_drive
  data_files:
  - split: train
    path: hafs_an_asim/ibrahim_al_akhdar_drive-*
- config_name: ibrahim_al_asiri_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ibrahim_al_asiri_mp3quran-*
- config_name: ibrahim_al_jarmy_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ibrahim_al_jarmy_mp3quran-*
- config_name: ibrahim_aldosari_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/ibrahim_aldosari_mp3quran-*
- config_name: ibrahim_saqr_al_zaeem_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/ibrahim_saqr_al_zaeem_way2quran-*
- config_name: idrees_abkar_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/idrees_abkar_mp3quran-*
- config_name: imad_zuhair_hafez_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/imad_zuhair_hafez_mp3quran-*
- config_name: islam_sobhi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/islam_sobhi_mp3quran-*
- config_name: islam_sobhi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/islam_sobhi_way2quran-*
- config_name: issa_omar_sanankoua_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/issa_omar_sanankoua_mp3quran-*
- config_name: jamaan_al_osaimi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/jamaan_al_osaimi_mp3quran-*
- config_name: jamal_shaker_abdullah_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/jamal_shaker_abdullah_mp3quran-*
- config_name: junaid_adam_abdullah_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/junaid_adam_abdullah_mp3quran-*
- config_name: khalid_abdulkafi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/khalid_abdulkafi_mp3quran-*
- config_name: khalid_al_ghamdi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/khalid_al_ghamdi_way2quran-*
- config_name: khalid_al_jaleel_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/khalid_al_jaleel_mp3quran-*
- config_name: khalid_al_mohana_drive
  data_files:
  - split: train
    path: hafs_an_asim/khalid_al_mohana_drive-*
- config_name: khalid_al_qahtani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/khalid_al_qahtani_mp3quran-*
- config_name: khalid_mohammadi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/khalid_mohammadi_mp3quran-*
- config_name: khalifa_al_tunaiji_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/khalifa_al_tunaiji_tarteel-*
- config_name: maher_al_muaiqly_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/maher_al_muaiqly_mp3quran-*
- config_name: maher_al_muaiqly_muallim_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/maher_al_muaiqly_muallim_mp3quran-*
- config_name: maher_al_muaiqly_qdc
  data_files:
  - split: train
    path: hafs_an_asim/maher_al_muaiqly_qdc-*
- config_name: maher_al_muaiqly_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/maher_al_muaiqly_tarteel-*
- config_name: maher_shakhashero_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/maher_shakhashero_mp3quran-*
- config_name: mahmoud_abdul_hakam_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_abdul_hakam_mp3quran-*
- config_name: mahmoud_al_rifai_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_al_rifai_mp3quran-*
- config_name: mahmoud_ali_al_banna_mujawwad_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_ali_al_banna_mujawwad_mp3quran-*
- config_name: mahmoud_ali_al_banna_qdc
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_ali_al_banna_qdc-*
- config_name: mahmoud_khalil_al_husary_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_khalil_al_husary_mp3quran-*
- config_name: mahmoud_khalil_al_husary_mujawwad_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_khalil_al_husary_mujawwad_tarteel-*
- config_name: mahmoud_khalil_al_husary_qdc_128k
  data_files:
  - split: train
    path: hafs_an_asim/mahmoud_khalil_al_husary_qdc_128k-*
- config_name: majed_al_zamil_yt
  data_files:
  - split: train
    path: hafs_an_asim/majed_al_zamil_yt-*
- config_name: malallah_abdulrahman_al_jaber_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/malallah_abdulrahman_al_jaber_mp3quran-*
- config_name: mansour_al_salemi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mansour_al_salemi_mp3quran-*
- config_name: mehdi_faqir_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/mehdi_faqir_way2quran-*
- config_name: mishary_rashid_al_afasy_2008_qdc
  data_files:
  - split: train
    path: hafs_an_asim/mishary_rashid_al_afasy_2008_qdc-*
- config_name: mishary_rashid_al_afasy_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mishary_rashid_al_afasy_mp3quran-*
- config_name: moeedh_al_harthi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/moeedh_al_harthi_mp3quran-*
- config_name: mohammed_abdulkareem_qdc
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_abdulkareem_qdc-*
- config_name: mohammed_al_barrak_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_barrak_way2quran-*
- config_name: mohammed_al_bukheet_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_bukheet_mp3quran-*
- config_name: mohammed_al_faqih_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_faqih_mp3quran-*
- config_name: mohammed_al_hudhaif_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_hudhaif_way2quran-*
- config_name: mohammed_al_luhaidan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_luhaidan_mp3quran-*
- config_name: mohammed_al_tablawi_qdc
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_tablawi_qdc-*
- config_name: mohammed_al_zubaidi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_al_zubaidi_mp3quran-*
- config_name: mohammed_alghazali_archive
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_alghazali_archive-*
- config_name: mohammed_ayyub_drive
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_ayyub_drive-*
- config_name: mohammed_ayyub_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_ayyub_mp3quran-*
- config_name: mohammed_burhaji_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_burhaji_mp3quran-*
- config_name: mohammed_burhaji_yt
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_burhaji_yt-*
- config_name: mohammed_jibreel_qdc
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_jibreel_qdc-*
- config_name: mohammed_jibreel_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_jibreel_tvquran-*
- config_name: mohammed_khalil_al_qari_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_khalil_al_qari_mp3quran-*
- config_name: mohammed_othman_haj_ali_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_othman_haj_ali_way2quran-*
- config_name: mohammed_othman_khan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_othman_khan_mp3quran-*
- config_name: mohammed_rashad_al_sharif_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_rashad_al_sharif_mp3quran-*
- config_name: mohammed_saleh_alim_shah_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_saleh_alim_shah_mp3quran-*
- config_name: mohammed_siddiq_al_minshawi_1967_drive
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_siddiq_al_minshawi_1967_drive-*
- config_name: mohammed_siddiq_al_minshawi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mohammed_siddiq_al_minshawi_mp3quran-*
- config_name: mousa_bilal_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mousa_bilal_mp3quran-*
- config_name: muammar_zainal_al_sukaini_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/muammar_zainal_al_sukaini_way2quran-*
- config_name: muftah_al_sultani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/muftah_al_sultani_mp3quran-*
- config_name: mukhtar_al_haj_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mukhtar_al_haj_mp3quran-*
- config_name: mustafa_al_lahoni_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mustafa_al_lahoni_mp3quran-*
- config_name: mustafa_ismail_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mustafa_ismail_mp3quran-*
- config_name: mustafa_raad_al_azzawi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/mustafa_raad_al_azzawi_mp3quran-*
- config_name: nabil_al_rifai_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/nabil_al_rifai_mp3quran-*
- config_name: nasser_al_majed_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/nasser_al_majed_mp3quran-*
- config_name: nasser_al_osfor_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/nasser_al_osfor_mp3quran-*
- config_name: nasser_al_qatami_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/nasser_al_qatami_mp3quran-*
- config_name: nathier_al_malki_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/nathier_al_malki_mp3quran-*
- config_name: neamah_al_hassan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/neamah_al_hassan_mp3quran-*
- config_name: obaida_muafaq_archive
  data_files:
  - split: train
    path: hafs_an_asim/obaida_muafaq_archive-*
- config_name: obaida_muafaq_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/obaida_muafaq_way2quran-*
- config_name: osama_muhammad_abu_zaid_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/osama_muhammad_abu_zaid_way2quran-*
- config_name: peshawa_qadir_al_kurdi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/peshawa_qadir_al_kurdi_mp3quran-*
- config_name: raad_al_kurdi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/raad_al_kurdi_mp3quran-*
- config_name: raad_al_kurdi_yt
  data_files:
  - split: train
    path: hafs_an_asim/raad_al_kurdi_yt-*
- config_name: rami_al_deais_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/rami_al_deais_mp3quran-*
- config_name: saad_al_ghamdi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saad_al_ghamdi_mp3quran-*
- config_name: saad_al_ghamdi_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/saad_al_ghamdi_tarteel-*
- config_name: saber_abdulhakam_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saber_abdulhakam_mp3quran-*
- config_name: saber_abdulhakam_yt
  data_files:
  - split: train
    path: hafs_an_asim/saber_abdulhakam_yt-*
- config_name: saeed_ramadan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saeed_ramadan_mp3quran-*
- config_name: sahl_yassin_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/sahl_yassin_mp3quran-*
- config_name: salah_al_budair_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/salah_al_budair_mp3quran-*
- config_name: salah_al_budair_qdc
  data_files:
  - split: train
    path: hafs_an_asim/salah_al_budair_qdc-*
- config_name: salah_alhashim_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/salah_alhashim_mp3quran-*
- config_name: salah_bukhatir_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/salah_bukhatir_mp3quran-*
- config_name: saleh_al_habdan_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saleh_al_habdan_mp3quran-*
- config_name: saleh_al_quraishi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saleh_al_quraishi_mp3quran-*
- config_name: saleh_al_sahood_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saleh_al_sahood_mp3quran-*
- config_name: saleh_al_shamrani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saleh_al_shamrani_mp3quran-*
- config_name: salman_al_sadeiq_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/salman_al_sadeiq_mp3quran-*
- config_name: salman_obaid_al_mutairi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/salman_obaid_al_mutairi_way2quran-*
- config_name: saud_al_shuraim_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/saud_al_shuraim_mp3quran-*
- config_name: saud_al_shuraim_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/saud_al_shuraim_tarteel-*
- config_name: sayed_ahmed_hashemi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/sayed_ahmed_hashemi_mp3quran-*
- config_name: shahat_mohammed_anwar_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/shahat_mohammed_anwar_tvquran-*
- config_name: shahat_mohammed_anwar_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/shahat_mohammed_anwar_way2quran-*
- config_name: shaya_at_tamimi_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/shaya_at_tamimi_way2quran-*
- config_name: shirazad_taher_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/shirazad_taher_mp3quran-*
- config_name: tawfiq_as_sayegh_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/tawfiq_as_sayegh_mp3quran-*
- config_name: wadie_al_yamani_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/wadie_al_yamani_tvquran-*
- config_name: walid_atef_way2quran
  data_files:
  - split: train
    path: hafs_an_asim/walid_atef_way2quran-*
- config_name: yahya_hawwa_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/yahya_hawwa_mp3quran-*
- config_name: yasser_al_dosari_tarteel
  data_files:
  - split: train
    path: hafs_an_asim/yasser_al_dosari_tarteel-*
- config_name: yasser_al_dosari_yt
  data_files:
  - split: train
    path: hafs_an_asim/yasser_al_dosari_yt-*
- config_name: yasser_al_qurashi_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/yasser_al_qurashi_mp3quran-*
- config_name: yasser_salamah_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/yasser_salamah_mp3quran-*
- config_name: yusuf_alshoaey_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/yusuf_alshoaey_mp3quran-*
- config_name: yusuf_bin_noah_ahmed_tvquran
  data_files:
  - split: train
    path: hafs_an_asim/yusuf_bin_noah_ahmed_tvquran-*
- config_name: yusuf_edghouch_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/yusuf_edghouch_mp3quran-*
- config_name: zakaria_hamamah_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/zakaria_hamamah_mp3quran-*
- config_name: zaki_daghistani_mp3quran
  data_files:
  - split: train
    path: hafs_an_asim/zaki_daghistani_mp3quran-*
- config_name: ahmed_deban_qalon_mp3quran
  data_files:
  - split: train
    path: qalon_an_nafi/ahmed_deban_qalon_mp3quran-*
- config_name: ahmed_khader_al_trabulsi_qalon_tvquran
  data_files:
  - split: train
    path: qalon_an_nafi/ahmed_khader_al_trabulsi_qalon_tvquran-*
- config_name: ahmed_saleh_rajab_qalon_way2quran
  data_files:
  - split: train
    path: qalon_an_nafi/ahmed_saleh_rajab_qalon_way2quran-*
- config_name: al_dokali_mohammed_alaalim_qalon_mp3quran
  data_files:
  - split: train
    path: qalon_an_nafi/al_dokali_mohammed_alaalim_qalon_mp3quran-*
- config_name: moaz_mahmoud_hamed_qalon_way2quran
  data_files:
  - split: train
    path: qalon_an_nafi/moaz_mahmoud_hamed_qalon_way2quran-*
- config_name: saber_abdulhakam_qalon_way2quran
  data_files:
  - split: train
    path: qalon_an_nafi/saber_abdulhakam_qalon_way2quran-*
- config_name: walid_al_naihi_qalon_mp3quran
  data_files:
  - split: train
    path: qalon_an_nafi/walid_al_naihi_qalon_mp3quran-*
- config_name: abdur_rashid_sufi_shubah_qdc
  data_files:
  - split: train
    path: shubah_an_asim/abdur_rashid_sufi_shubah_qdc-*
- config_name: saber_abdulhakam_shubah_way2quran
  data_files:
  - split: train
    path: shubah_an_asim/saber_abdulhakam_shubah_way2quran-*
- config_name: abdelaziz_al_qari_abu_ismail_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/abdelaziz_al_qari_abu_ismail_warsh_way2quran-*
- config_name: abdelkarim_al_daghoush_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/abdelkarim_al_daghoush_warsh_way2quran-*
- config_name: abdelmoujib_benkirane_archive
  data_files:
  - split: train
    path: warsh_an_nafi/abdelmoujib_benkirane_archive-*
- config_name: abdulbasit_abdulsamad_warsh_qdc
  data_files:
  - split: train
    path: warsh_an_nafi/abdulbasit_abdulsamad_warsh_qdc-*
- config_name: aloyoon_al_koshi_warsh_mp3quran
  data_files:
  - split: train
    path: warsh_an_nafi/aloyoon_al_koshi_warsh_mp3quran-*
- config_name: hamza_al_jazairi_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/hamza_al_jazairi_warsh_way2quran-*
- config_name: kamel_al_bayli_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/kamel_al_bayli_warsh_way2quran-*
- config_name: mansour_al_wahrani_al_jazairi_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/mansour_al_wahrani_al_jazairi_warsh_way2quran-*
- config_name: mohammed_saayed_warsh_mp3quran
  data_files:
  - split: train
    path: warsh_an_nafi/mohammed_saayed_warsh_mp3quran-*
- config_name: omar_al_qazabri_warsh_mp3quran
  data_files:
  - split: train
    path: warsh_an_nafi/omar_al_qazabri_warsh_mp3quran-*
- config_name: saber_abdulhakam_warsh_way2quran
  data_files:
  - split: train
    path: warsh_an_nafi/saber_abdulhakam_warsh_way2quran-*
- config_name: yassin_al_jazaery_warsh_mp3quran
  data_files:
  - split: train
    path: warsh_an_nafi/yassin_al_jazaery_warsh_mp3quran-*
- config_name: mushafs
  data_files:
  - split: all
    path: mushafs/all-*
---

<p align="center">
  <a href="https://aligner.qud.dev/"><img src="https://img.shields.io/badge/%F0%9F%A4%97%20Tool-Qur'anic%20Universal%20Aligner-E8C32E" alt="Tool - Qur'anic Universal Aligner"></a>
  <a href="https://audio.qud.dev/"><img src="https://img.shields.io/badge/%F0%9F%A4%97%20Website-Qur'anic%20Universal%20Audio-E8C32E" alt="Website - Qur'anic Universal Audio"></a>
  <br>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio"><img src="https://img.shields.io/badge/Recitations-248-d4842a" alt="Timestamped recitations"></a>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio"><img src="https://img.shields.io/badge/Riwayat-4-f0ad4e" alt="Timestamped riwayat"></a>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio"><img src="https://img.shields.io/badge/Hours-6%2C750h%2B-d4842a" alt="Timestamped audio hours"></a>
  <br>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio/releases/latest"><img src="https://img.shields.io/github/v/release/QUD-Technologies/quranic-universal-audio?label=Release&color=4a5568" alt="Latest Release"></a>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio"><img src="https://img.shields.io/github/stars/QUD-Technologies/quranic-universal-audio?style=social" alt="GitHub stars"></a>
  <a href="https://github.com/QUD-Technologies/quranic-universal-audio/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-QUA%20Dataset%201.0-4a5568" alt="License"></a>
</p>

<h1 align="center">Qur'anic Universal Ayahs</h1>

Qur'anic Universal Audio (QUA) is a project that unifies recitations on the internet and generates timing data — community-verified results and constantly expanding dataset.

This dataset pairs ayah by ayah audio with word-level timestamps and waqf-aware segment data. Repeated words are preserved in `text_uthmani` and `word_timestamps`, so the row reflects what the reciter actually recited rather than a plain copy of canonical ayah text.

> **Tip:** Click the three dots (···) at the top right and toggle **Notifications** to get updates whenever recitations are added or refreshed.

## Dataset

Mushaf configs contain one row per ayah. Each row includes embedded ayah audio, recited Uthmani text, word timestamps, waqf-aware segments, and source-audio mappings.

The `mushafs` subset is the dataset catalog index. It has one row per published mushaf, joined with reciter names, riwayah/style/channel labels, audio metadata, and coverage.

Each remaining subset is one published mushaf — a config named after the mushaf slug, with a single `train` split. Riwayah, style, and channel for each mushaf live in the `mushafs` catalog.

## Mushaf Schema

| Column | Type | Notes |
|---|---|---|
| `audio` | `Audio` | Ayah MP3 clip. |
| `surah` | `int32` | Surah number, 1-114. |
| `ayah` | `int32` | Ayah number within the surah. |
| `duration_ms` | `int32` | Clip duration. |
| `text_uthmani` | `string` | Exact recited DigitalKhatt V2 text. |
| `segments` | `[[int,int,int,int]]` | Waqf/pause-aware regions: `[word_from, word_to, start_ms, end_ms]`. |
| `word_timestamps` | `[[int,int,int]]` | `[word_idx, start_ms, end_ms]`; word indices are 1-based. |
| `source_url` | `string` | Original chapter or ayah audio URL. |
| `source_offset_ms` | `int32` | Clip start inside `source_url`. |

All row timestamps are relative to the ayah clip. Use `source_offset_ms + timestamp_ms` when mapping a row back to its source audio.

## Catalog Schema

One row per published mushaf.

| Column | Type | Notes |
|---|---|---|
| `slug` | `string` | Stable mushaf identifier (also the subset/config name). |
| `reciter_id` | `string` | Stable reciter identifier (shared across that reciter's mushafs). |
| `name_en`, `name_ar` | `string` | Reciter display name (English / Arabic). |
| `country` | `string` | Reciter country, ISO 3166-1 alpha-2 (e.g. `SA`). |
| `riwayah` | `string` | Riwayah name (e.g. `Hafs`). |
| `style` | `string` | Recitation style (e.g. `Murattal`, `Mujawwad`). |
| `recording_context` | `string` | Recitation context (e.g. `Studio`, `Taraweeh`). |
| `recording_year` | `int32` | Year recorded, when known. |
| `channel` | `string` | Distribution channel name. |
| `audio_category` | `string` | How source audio is segmented: `by_surah` \| `by_ayah`. |
| `chapter_count` | `int32` | Number of chapters in the mushaf. |
| `codec` | `string` | Audio codec. |
| `container` | `string` | File container. |
| `sample_rate_hz` | `int32` | Sample rate. |
| `channels` | `int32` | `1` = mono, `2` = stereo. |
| `bitrate_mode` | `string` | `cbr` \| `vbr` \| `mixed` \| `unknown`. `mixed` = chapters differ. |
| `bitrate_kbps_nominal` | `int32` | Nominal bitrate; `null` when `bitrate_mode` is `mixed`. |
| `total_duration_hours` | `float32` | Total mushaf audio duration, in hours (1 dp). |
| `published_at` | `string` | When the mushaf first entered the dataset, ISO-8601. |
| `updated_at` | `string` | When the mushaf was last published/refreshed, ISO-8601. |

## Usage

The dataset is gated: accept the license on this page, then authenticate (`hf auth login`, or pass `token=`).

```python
from datasets import load_dataset

ds = load_dataset(
    "QUD-Technologies/quranic-universal-ayahs",
    "khalifa_al_tunaiji_tarteel",
    split="train",
)

row = ds[0]
print(row["surah"], row["ayah"])
print(row["word_timestamps"])
print(row["segments"])
```

```python
catalog = load_dataset(
    "QUD-Technologies/quranic-universal-ayahs",
    "mushafs",
    split="all",
)

print(catalog[0]["name_en"], catalog[0]["riwayah"])
```

## Notes

- Best for quick access to verse audio and timestamps together, ayah-by-ayah playback, and ML research.
- Also see [GitHub Releases](https://github.com/QUD-Technologies/quranic-universal-audio/releases/latest), a parallel format using JSON files with versioning and checksums, suitable for offline usage.
- Recitation audio, Qur'an text editions and fonts are not relicensed, and remain under their own terms (see NOTICE).

## License

[QUA Dataset License 1.0](https://github.com/QUD-Technologies/quranic-universal-audio/blob/main/LICENSE) (`qua-dataset-1.0`), by [QUD Technologies](https://qud.dev).

In short: use it freely, including in commercial products, but any feature built on this data, directly or through a model trained, fine-tuned, distilled, evaluated or benchmarked on it, must be available in full to every user at no extra charge (no paywall, paid tier or rationing), in an app that is itself free to get; other, unrelated features may be paid, and ads may not interrupt or block the recitation. Obtain the data only from QUA's release channels, and don't sell or republish it, raw or converted. Models may be published under the same license. Published models and datasets must declare they used QUA. Credit QUD Technologies - Qur'anic Universal Audio. The full license text governs.

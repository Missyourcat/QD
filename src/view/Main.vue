<script setup lang="ts">
import BubbleVue from '@/components/Bubble.vue';


</script>
<template>
    <div id='All_Style'>
        <div id='header'></div>
        <BubbleVue />
        <div id='footer'>
            
        </div>
    </div>

</template>
<style scoped>
body {
    margin: 0;
    padding: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #89ABE3FF 0%, #F6F6F6FF 100%);
   
}


#All_Style {
    display: grid;
    grid-template-rows: 60px 1fr 60px;
    height: 100vh;
    width: 90vw;
    max-width: 1200px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 2px solid rgba(255, 255, 255, 0.4);
    box-shadow:
        inset 0 0 10px rgba(255, 255, 255, 0.3),
        0 12px 30px rgba(0, 0, 0, 0.15);
    border-radius: 24px;
    overflow: hidden;
}

#header {
    background: linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.75),
        rgba(240, 248, 255, 0.45)
    );
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.7);
    box-shadow:
        inset 0 -1px 2px rgba(255, 255, 255, 0.6),
        0 2px 6px rgba(0, 0, 0, 0.05);
}


#footer {
    background: linear-gradient(
        180deg,
        rgba(200, 230, 245, 0.55),
        rgba(170, 210, 235, 0.45)
    );
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    box-shadow:
        inset 0 1px 3px rgba(255, 255, 255, 0.4),
        0 -4px 12px rgba(0, 0, 0, 0.08);
    text-align: center;
}

.author {
  font-weight: bold;
  margin: 0;
}

.creation-insight {
  font-size: 0.9em;
  opacity: 0.8;
  margin: 5px 0 0;
}
</style>
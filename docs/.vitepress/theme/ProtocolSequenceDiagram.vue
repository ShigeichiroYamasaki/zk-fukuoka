<script setup>
const props = defineProps({
  actors: { type: Array, required: true },
  events: { type: Array, required: true },
  en: Boolean,
  ariaLabel: { type: String, default: '' },
});

const tx = value => Array.isArray(value) && value.length === 2
  ? value[props.en ? 1 : 0]
  : value ?? '';
const actorName = actor => tx(actor.name ?? actor);
const actorRole = actor => tx(actor.role);
const actorShort = actor => tx(actor.short ?? actor.name ?? actor);
const lanePosition = index => `${((index + 0.5) / props.actors.length) * 100}%`;
const arrowStyle = event => {
  const from = (event.from + 0.5) / props.actors.length * 100;
  const to = (event.to + 0.5) / props.actors.length * 100;
  return { left: `${Math.min(from, to)}%`, width: `${Math.abs(to - from)}%` };
};
</script>

<template>
  <div class="protocol-sequence" role="group" :aria-label="ariaLabel || undefined">
    <div class="ps-desktop" :style="{ '--ps-lane-count': actors.length }">
      <div class="ps-actors">
        <div v-for="(actor, index) in actors" :key="index" class="ps-actor">
          <strong>{{ actorName(actor) }}</strong>
          <small v-if="actorRole(actor)">{{ actorRole(actor) }}</small>
        </div>
      </div>
      <div class="ps-events">
        <div class="ps-lifelines" aria-hidden="true">
          <span v-for="(_, index) in actors" :key="index" :style="{ left: lanePosition(index) }" />
        </div>
        <div v-for="(event, index) in events" :key="index" class="ps-event">
          <template v-if="event.kind === 'message'">
            <div class="ps-event-label">
              <span class="ps-actor-prefix">{{ actorShort(actors[event.from]) }}</span>
              <span>{{ tx(event.label) }}</span>
              <small v-if="event.detail">{{ tx(event.detail) }}</small>
            </div>
            <div class="ps-track" aria-hidden="true">
              <span class="ps-arrow" :class="event.from < event.to ? 'ps-arrow-right' : 'ps-arrow-left'" :style="arrowStyle(event)" />
            </div>
          </template>
          <div v-else class="ps-action-grid" :style="{ '--ps-lane-count': actors.length }">
            <div class="ps-action-lane" :style="{ gridColumn: event.actor + 1 }">
              <span class="ps-execution-spec" aria-hidden="true"></span>
              <p class="ps-action-text"><b class="ps-actor-prefix">{{ actorShort(actors[event.actor]) }}</b> {{ tx(event.label) }}</p>
              <small v-if="event.detail" class="ps-action-detail">{{ tx(event.detail) }}</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ps-mobile" :aria-label="ariaLabel || undefined">
      <div class="ps-mobile-actors" :style="{ '--ps-lane-count': actors.length }">
        <strong v-for="(actor, index) in actors" :key="index">{{ actorShort(actor) }}</strong>
      </div>
      <ol>
        <li v-for="(event, index) in events" :key="index">
          <div v-if="event.kind === 'message'" class="ps-mobile-route">
            <strong>{{ actorShort(actors[event.from < event.to ? event.from : event.to]) }}</strong>
            <span aria-hidden="true">{{ event.from < event.to ? '→' : '←' }}</span>
            <strong>{{ actorShort(actors[event.from < event.to ? event.to : event.from]) }}</strong>
          </div>
          <div v-else class="ps-mobile-internal">
            <div class="ps-mobile-action-owner">
              <strong>{{ actorName(actors[event.actor]) }}</strong>
              <span class="ps-mobile-execution-spec" aria-hidden="true"></span>
            </div>
            <p><b class="ps-mobile-actor-prefix">{{ actorShort(actors[event.actor]) }}</b> {{ tx(event.label) }}</p>
            <small v-if="event.detail">{{ tx(event.detail) }}</small>
          </div>
          <template v-if="event.kind === 'message'">
            <p><b class="ps-mobile-actor-prefix">{{ actorShort(actors[event.from]) }}</b> {{ tx(event.label) }}</p>
            <small v-if="event.detail">{{ tx(event.detail) }}</small>
          </template>
        </li>
      </ol>
    </div>
  </div>
</template>

<style scoped>
.protocol-sequence{max-width:760px;margin:12px auto;color:var(--vp-c-text-1)}
.ps-desktop{--ps-accent:var(--vp-c-brand-1);--ps-divider:var(--vp-c-divider);--ps-card:var(--vp-c-bg);--ps-soft:var(--vp-c-bg-soft)}
.ps-actors{display:grid;grid-template-columns:repeat(var(--ps-lane-count),minmax(0,1fr));gap:12px;margin-bottom:8px}
.ps-actor{min-width:0;padding:10px 8px;border:1px solid var(--ps-divider);border-radius:9px;background:var(--ps-card);text-align:center;overflow-wrap:anywhere}
.ps-actor strong,.ps-actor small{display:block;line-height:1.45}.ps-actor small{margin-top:3px;color:var(--vp-c-text-2);font-size:13px}
.ps-events{position:relative;isolation:isolate}
.ps-lifelines{position:absolute;inset:0;z-index:-1;pointer-events:none}
.ps-lifelines span{position:absolute;top:0;bottom:0;border-left:2px solid var(--vp-c-text-2,var(--ps-divider))}
.ps-event{min-width:0;padding:8px 0 2px}
.ps-event-label{position:relative;z-index:2;display:flex;justify-content:center;align-items:baseline;gap:8px;width:fit-content;max-width:100%;min-height:22px;margin-inline:auto;padding:3px 10px;border-radius:6px;background:var(--ps-card);text-align:center;line-height:1.5;overflow-wrap:anywhere}
.ps-event-label>span:last-of-type{min-width:0}
.ps-actor-prefix{flex:none;color:var(--ps-accent);font-weight:800}
.ps-event-label small{color:var(--vp-c-text-2)}
.ps-track{position:relative;height:30px;margin:2px 0 0}
.ps-arrow{position:absolute;top:50%;border-top:2px solid var(--ps-accent);transform:translateY(-50%)}
.ps-arrow:after{position:absolute;top:-6px;width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;content:""}
.ps-arrow-right:after{right:-1px;border-left:9px solid var(--ps-accent)}
.ps-arrow-left:after{left:-1px;border-right:9px solid var(--ps-accent)}
.ps-action-grid{display:grid;grid-template-columns:repeat(var(--ps-lane-count),minmax(0,1fr));padding:8px 0 10px}.ps-action-lane{display:grid;justify-items:center;align-content:start;min-width:0;padding:0 8px}.ps-execution-spec{display:block;width:18px;height:38px;box-sizing:border-box;border:2px solid var(--ps-accent);border-radius:2px;background:var(--ps-card)}.ps-action-text{max-width:100%;margin:5px 0 0;padding:3px 8px;border-radius:6px;background:var(--ps-card);text-align:center;line-height:1.5;overflow-wrap:anywhere}.ps-action-detail{max-width:100%;margin-top:3px;color:var(--vp-c-text-2);text-align:center;overflow-wrap:anywhere}
.ps-mobile{display:none}
@media(max-width:640px){
 .ps-desktop{display:none}.ps-mobile{display:block}
 .ps-mobile-actors{display:grid;grid-template-columns:repeat(var(--ps-lane-count),minmax(0,1fr));gap:6px}
 .ps-mobile-actors strong{min-width:0;padding:7px 4px;border:1px solid var(--vp-c-divider);border-radius:7px;background:var(--vp-c-bg);text-align:center;font-size:12px;overflow-wrap:anywhere}
 .ps-mobile ol{display:grid;gap:8px;margin:9px 0 0;padding:0;list-style:none}
 .ps-mobile li{min-width:0;padding:9px 10px;border:1px solid var(--vp-c-divider);border-radius:8px;background:var(--vp-c-bg);line-height:1.55;overflow-wrap:anywhere}
 .ps-mobile-route{display:flex;align-items:center;justify-content:center;gap:8px;min-height:28px;color:var(--vp-c-brand-1)}
 .ps-mobile-route strong{padding:2px 6px;border:1px solid var(--vp-c-divider);border-radius:5px;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);font-size:12px}
 .ps-mobile-route span{font-weight:800;font-size:17px}.ps-mobile-internal{display:grid;justify-items:center}.ps-mobile-action-owner{display:grid;justify-items:center;gap:4px}.ps-mobile-action-owner>strong{font-size:12px}.ps-mobile-execution-spec{display:block;width:15px;height:30px;box-sizing:border-box;border:2px solid var(--vp-c-brand-1);border-radius:2px;background:var(--vp-c-bg)}
 .ps-mobile li p{margin:5px 0 0;font-size:13px}.ps-mobile-actor-prefix{display:inline-block;margin-right:4px;padding:0 5px;border-radius:4px;background:var(--vp-c-bg-soft);color:var(--vp-c-brand-1)}
 .ps-mobile li>small{display:block;margin-top:4px;color:var(--vp-c-text-2)}
}
</style>

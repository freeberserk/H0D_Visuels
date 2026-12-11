import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {canAttachVisualAsset} from "../scripts/h0d-visual-core.mjs";
const read=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url)));
const assets=read("data/assets-index.json").assets.filter(a=>a.category==="faction");
const profiles=read("data/visuals.json").entries.filter(e=>e.kind==="faction");
test("les références ne peuvent pas devenir des variantes par association dans la galerie",()=>{
 assert.equal(canAttachVisualAsset({status:"reference"},"garde"),false);
 assert.equal(canAttachVisualAsset({status:"mapped",suggestedKeys:["unique-elys-9"]},"garde"),false);
 assert.equal(canAttachVisualAsset({status:"mapped",suggestedKeys:["unique-elys-9"]},"unique-elys-9"),true);
 assert.equal(canAttachVisualAsset({status:"unassigned"},"garde"),true);
});
test("la galerie définit une hauteur et une piste de grille bornées",()=>{
 const css=readFileSync(new URL("../styles/h0d-visuels.css",import.meta.url),"utf8");
 assert.ok(css.includes("grid-template-rows:minmax(0,1fr)"));
 assert.match(css,/\.h0dv-body\{[^}]*overflow-y:auto[^}]*min-height:0/);
 assert.match(css,/\.h0dv-side\{[^}]*min-height:0[^}]*overflow-y:auto/);
});
test("lot Factions complet ou non encore importé (aucun lot partiel)",()=>{
 if(!assets.length){assert.equal(profiles.length,0);return;}
 assert.equal(assets.length,117);
 assert.equal(assets.filter(a=>a.status==="reference").length,17);
 assert.equal(assets.filter(a=>a.status==="unassigned").length,4);
 assert.equal(assets.filter(a=>a.status==="mapped").length,96);
 assert.equal(profiles.length,64);
 const variants=profiles.flatMap(e=>e.variants.map(v=>({...v,key:e.key})));
 assert.equal(variants.filter(v=>v.approved).length,85);
 assert.equal(variants.filter(v=>v.key.startsWith("unique-")).length,20);
 const src=new Set(assets.map(a=>a.src));
 assert.equal(src.size,117);
 for(const a of assets){
  assert.ok(existsSync(new URL("../"+a.src,import.meta.url)),a.src);
  if(a.status!=="mapped")assert.ok(!variants.some(v=>v.portrait===a.src||v.token===a.src),a.src);
  else assert.ok(variants.some(v=>v.portrait===a.src&&a.suggestedKeys.includes(v.key)),a.src);
 }
 for(const v of variants)if(v.key.startsWith("unique-"))assert.equal(v.approved,false);
 assert.ok(profiles.find(e=>e.key==="auxiliaire-restaure"));
 const expected={"raska-trois-noeuds":"capitaine-de-caravane","mara-sable-clair":"pisteur-de-caravane","lio-mains-fines":"recuperateur-des-routes","nali-des-baumes":"medecin-de-convoi","iria":"messager-caravane","tovo":"conducteur-de-brise-route","senn":"negociateur-arme","daro":"garde-de-caravane"};
 for(const [name,archetype] of Object.entries(expected)){
  const p=profiles.find(e=>e.key==="unique-longue-corde-"+name);
  assert.ok(p,name);assert.equal(p.archetypeKey,archetype);assert.equal(p.variants.length,1);assert.equal(p.variants[0].approved,false);
  assert.ok(!canAttachVisualAsset(assets.find(a=>a.src===p.variants[0].portrait),archetype));
 }
 assert.equal(variants.length,105);
});

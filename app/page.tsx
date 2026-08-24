"use client";

import { useState } from "react";

const plans = [
  { name:"Essencial", monthly:139, description:"Treine no seu ritmo", perks:["Musculação e cardio","App de treinos","Avaliação inicial"] },
  { name:"Performance", monthly:189, description:"Resultado com acompanhamento", perks:["Tudo do Essencial","Aulas coletivas","Reavaliação trimestral"], featured:true },
  { name:"Black", monthly:259, description:"Sua melhor experiência", perks:["Tudo do Performance","Personal 1x por mês","Acesso a todas unidades"] },
];
const classes: Record<string,string[]> = { Seg:["06:30 · HIIT","12:15 · Core","19:00 · Funcional"], Ter:["07:00 · Bike","18:00 · Mobilidade","20:00 · Boxe"], Qua:["06:30 · HIIT","12:15 · Core","19:30 · Yoga"], Qui:["07:00 · Bike","18:00 · Funcional","20:00 · Boxe"], Sex:["06:30 · HIIT","18:30 · Dance","19:30 · Alongamento"] };

export default function Home(){
  const [cycle,setCycle]=useState<"Mensal"|"Trimestral"|"Anual">("Anual");
  const [selected,setSelected]=useState("Performance");
  const [day,setDay]=useState("Seg");
  const multiplier=cycle==="Mensal"?1:cycle==="Trimestral"?.92:.82;
  const current=plans.find((plan)=>plan.name===selected) ?? plans[1];
  const price=Math.round(current.monthly*multiplier);
  const message=encodeURIComponent(`Olá, Atlas Prime! Quero conhecer o plano ${selected} no ciclo ${cycle}, a partir de R$ ${price}/mês.`);
  return <main>
    <header><a className="logo" href="#inicio"><span>▲</span>ATLAS <b>PRIME</b></a><nav><a href="#modalidades">Modalidades</a><a href="#agenda">Agenda</a><a href="#planos">Planos</a></nav><a className="mini-cta" href="#planos">Comece agora ↗</a></header>
    <section className="hero" id="inicio"><div className="hero-copy"><span className="label">Performance começa com decisão.</span><h1>Mais forte.<br /><i>A cada treino.</i></h1><p>Estrutura completa, método inteligente e uma comunidade que transforma constância em resultado.</p><div className="hero-buttons"><a className="cta" href="#planos">Treine 7 dias grátis <span>↗</span></a><a href="#modalidades">Explore a Atlas ↓</a></div><div className="hero-stats"><div><b>1.800m²</b><span>de estrutura</span></div><div><b>+42</b><span>profissionais</span></div><div><b>06–23h</b><span>segunda a sábado</span></div></div></div></section>
    <section className="pulse"><span>Força</span><i>+</i><span>Mobilidade</span><i>+</i><span>Energia</span><i>+</i><span>Comunidade</span><i>+</i><span>Evolução</span></section>
    <section className="programs section" id="modalidades"><div className="title-row"><div><span className="label lime">Modalidades</span><h2>Seu objetivo.<br />Nosso <i>método.</i></h2></div><p>Do primeiro treino à alta performance, uma jornada desenhada para evoluir com segurança e propósito.</p></div><div className="program-grid">{[{n:"01",title:"Strength",text:"Força e técnica com progressão orientada.",icon:"↗"},{n:"02",title:"HIIT",text:"Intensidade inteligente para seu condicionamento.",icon:"↗"},{n:"03",title:"Mobility",text:"Movimento, consciência e prevenção de lesões.",icon:"↗"}].map((item)=><article key={item.title}><small>{item.n}</small><div className="program-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <section className="manifest"><div className="manifest-image" role="img" aria-label="Atletas treinando na Atlas Prime"></div><div><span className="label lime">Mais que uma academia</span><h2>Não espere<br />motivação.</h2><h3>Construa disciplina.</h3><p>Equipamentos de ponta ajudam. Mas é o ambiente, a orientação e quem treina ao seu lado que fazem você voltar amanhã.</p><a href="#planos">Conheça a experiência Atlas ↗</a></div></section>
    <section className="schedule section" id="agenda"><div><span className="label lime">Grade de aulas</span><h2>Encontre seu<br />próximo treino.</h2></div><div className="schedule-panel"><div className="day-tabs">{Object.keys(classes).map((item)=><button className={day===item?"active":""} onClick={()=>setDay(item)} key={item}>{item}</button>)}</div><div className="class-list">{classes[day].map((item)=><div key={item}><b>{item.split(" · ")[0]}</b><span>{item.split(" · ")[1]}</span><button aria-label={`Reservar ${item}`}>Reservar ↗</button></div>)}</div></div></section>
    <section className="plans section" id="planos"><div className="plans-heading"><span className="label">Planos</span><h2>Escolha seu ritmo.</h2><div className="cycle" aria-label="Ciclo de pagamento">{(["Mensal","Trimestral","Anual"] as const).map((item)=><button className={cycle===item?"active":""} onClick={()=>setCycle(item)} key={item}>{item}{item==="Anual"?<small>−18%</small>:null}</button>)}</div></div><div className="plan-grid">{plans.map((plan)=><article className={selected===plan.name?"selected":""} key={plan.name} onClick={()=>setSelected(plan.name)}><div className="plan-top"><span>{plan.name}</span>{plan.featured?<small>Recomendado</small>:null}</div><p>{plan.description}</p><div className="price"><sup>R$</sup><b>{Math.round(plan.monthly*multiplier)}</b><span>/ mês</span></div><ul>{plan.perks.map((perk)=><li key={perk}>✓ {perk}</li>)}</ul><button onClick={()=>setSelected(plan.name)}>Escolher {plan.name}</button></article>)}</div><div className="plan-summary"><p><b>{selected} · {cycle}</b><br />R$ {price}/mês <small>valor demonstrativo</small></p><a href={`https://wa.me/5585999999999?text=${message}`} target="_blank" rel="noreferrer">Quero experimentar ↗</a></div></section>
    <section className="final-cta"><span>Seu próximo nível começa aqui.</span><a href="#planos">Agende seu treino grátis ↗</a></section>
    <footer><div className="logo"><span>▲</span>ATLAS <b>PRIME</b></div><p>Seg–Sáb · 06h às 23h<br />Fortaleza, CE</p><p>Projeto demonstrativo de portfólio.<br />Informações e contatos fictícios.</p></footer>
  </main>
}

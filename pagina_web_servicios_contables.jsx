import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, Star, X, FileText, Banknote, Car, Receipt } from "lucide-react";
import { motion } from "framer-motion";

const serviciosInfo = {
  "Asesoría SAT": "Te guiamos paso a paso para cumplir con el SAT, evitar multas y mantenerte en regla.",
  "Devoluciones SAT": "Gestionamos tu saldo a favor para que recuperes tu dinero rápido y sin errores.",
  "Contabilidad en plataformas como Uber, DiDi, Rappi, InDriver": "Especialistas en apps digitales, optimizamos tus impuestos.",
  "Declaraciones fiscales": "Presentamos tus declaraciones correctamente y a tiempo para evitar sanciones."
};

const serviciosImagenes = {
  "Asesoría SAT": "https://images.unsplash.com/photo-1605902711622-cfb43c4437b5",
  "Devoluciones SAT": "https://images.unsplash.com/photo-1579621970795-87facc2f976d",
  "Contabilidad en plataformas como Uber, DiDi, Rappi, InDriver": "/didi-uber.jpg",
  "Declaraciones fiscales": "https://images.unsplash.com/photo-1554224155-1696413565d3"
};

const serviciosIconos = {
  "Asesoría SAT": <FileText size={32} className="text-cyan-400" />,
  "Devoluciones SAT": <Banknote size={32} className="text-cyan-400" />,
  "Contabilidad en plataformas como Uber, DiDi, Rappi, InDriver": <Car size={32} className="text-cyan-400" />,
  "Declaraciones fiscales": <Receipt size={32} className="text-cyan-400" />
};

export default function ContabilidadPage() {
  const [form, setForm] = useState({ nombre: "", telefono: "" });
  const [selectedService, setSelectedService] = useState(null);

  // Contadores realistas (inician altos)
  const [clientes, setClientes] = useState(120);
  const [saldos, setSaldos] = useState(80000);
  const [opinionesCount, setOpinionesCount] = useState(95);

  useEffect(() => {
    const interval = setInterval(() => {
      setClientes((c) => (c < 150 ? c + 1 : c));
      setSaldos((s) => (s < 120000 ? s + 1000 : s));
      setOpinionesCount((o) => (o < 120 ? o + 1 : o));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  const [reviews, setReviews] = useState([
    { texto: "Excelente servicio, recuperé mi saldo a favor rápido", estrellas: 5 },
    { texto: "Muy profesionales, me ayudaron con el SAT sin problemas", estrellas: 5 },
    { texto: "100% recomendados, atención rápida y clara", estrellas: 5 }
  ]);
  const [newReview, setNewReview] = useState("");

  const whatsappNumber = "5215520211084";
  const tiktokUrl = "https://www.tiktok.com/@bpalberto_27";

  const handleSubmit = (e) => {
    e.preventDefault();
    const mensaje = `Hola, soy ${form.nombre}, mi número es ${form.telefono}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(mensaje)}`, "_blank");
    setForm({ nombre: "", telefono: "" });
  };

  const addReview = () => {
    if (!newReview) return;
    setReviews([...reviews, { texto: newReview, estrellas: 5 }]);
    setNewReview("");
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-black text-white p-6 overflow-hidden">

      {/* NAV */}
      <nav className="flex justify-between items-center mb-10 px-4 py-3 bg-black/30 backdrop-blur-xl border border-cyan-400/30 rounded-2xl">
        <h1 className="text-xl font-bold text-cyan-400">CONTA ASESORIAS LAV</h1>
        <a href={`https://wa.me/${whatsappNumber}`} target="_blank">
          <Button className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black">Contactar</Button>
        </a>
      </nav>

      {/* HERO MEJORADO */}
      <section className="text-center mb-12">
        <h1 className="text-5xl text-cyan-400 font-bold">💰 Recupera tu dinero del SAT sin errores ni multas</h1>
        <p className="text-gray-300 mt-2">⚡ Respuesta en menos de 10 minutos</p>
        <p className="text-green-400">📲 Revisión GRATIS de tu caso</p>

        <motion.a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola, quiero revisión gratis de mi caso fiscal")}`}
          target="_blank"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        >
          <Button className="mt-6 bg-green-500 text-black text-lg px-6 py-3">
            🚗 Soy conductor → quiero ayuda
          </Button>
        </motion.a>

        <p className="mt-2 text-sm text-yellow-400">🔥 Solo hoy revisión GRATIS (cupos limitados)</p>
        <p className="text-sm text-green-400">+50 conductores ya ayudados</p>
      </section>

      {/* SECCIÓN PARA QUIÉN ES */}
      <section className="mb-16 text-center">
        <h2 className="text-cyan-400 text-2xl mb-4">¿Esto es para ti?</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div>✔️ Conductores Uber / DiDi</div>
          <div>✔️ Personas con saldo a favor</div>
          <div>✔️ Problemas con el SAT</div>
        </div>
      </section>

      {/* CONTADORES */}
      <section className="grid md:grid-cols-3 gap-6 text-center mb-16">
        <div className="bg-black/50 p-6 rounded-xl border border-cyan-400">
          <h2 className="text-4xl text-cyan-400 font-bold">{clientes}+</h2>
          <p>Clientes atendidos</p>
        </div>
        <div className="bg-black/50 p-6 rounded-xl border border-cyan-400">
          <h2 className="text-4xl text-cyan-400 font-bold">${saldos.toLocaleString()}+</h2>
          <p>Recuperaciones SAT</p>
        </div>
        <div className="bg-black/50 p-6 rounded-xl border border-cyan-400">
          <h2 className="text-4xl text-cyan-400 font-bold">{opinionesCount}+</h2>
          <p>Opiniones positivas</p>
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="grid md:grid-cols-4 gap-6 mb-16">
        {Object.keys(serviciosInfo).map((servicio, i) => (
          <Card key={i} className="bg-black/60 border border-cyan-400 overflow-hidden">
            <img src={serviciosImagenes[servicio]} alt={servicio} className="w-full h-32 object-cover" />
            <CardContent className="p-4 text-center">
              {serviciosIconos[servicio]}
              <h2 className="text-cyan-400">{servicio}</h2>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* RESEÑAS */}
      <section className="mb-16">
        <h2 className="text-cyan-400 text-center mb-6">⭐ Opiniones</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r,i)=>(
            <Card key={i} className="bg-black/60 border border-cyan-400">
              <CardContent className="p-4 text-center">
                <div className="flex justify-center">{[...Array(r.estrellas)].map((_,i)=>(<Star key={i}/>))}</div>
                <p>“{r.texto}”</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CHAT PREMIUM TIPO CONVERSACIÓN */}
      <div className="fixed bottom-6 right-6 z-50">

        {/* BURBUJA DE MENSAJE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mb-2 bg-white text-black p-3 rounded-xl shadow-lg max-w-xs"
        >
          <p className="text-sm">👋 Hola, ¿tienes dudas sobre el SAT?</p>
          <p className="text-sm">💰 Podemos ayudarte a recuperar tu dinero</p>
        </motion.div>

        {/* RESPUESTA SIMULADA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="mb-3 bg-cyan-500 text-black p-3 rounded-xl shadow-lg max-w-xs ml-auto"
        >
          <p className="text-sm">📲 Escríbenos y revisamos tu caso GRATIS</p>
        </motion.div>

        {/* BOTÓN CHAT */}
        <a
          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola, quiero información sobre mis impuestos")}`}
          target="_blank"
          className="flex items-center justify-center bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-xl"
        >
          <MessageCircle className="text-black" />
        </a>
      </div>

      {/* FOOTER */}
      <footer className="text-center border-t border-cyan-400 pt-6">
        <p><Phone size={16}/> 5520211084</p>
        <p><Mail size={16}/> betsluis@gmail.com</p>
      </footer>
    </div>
  );
}

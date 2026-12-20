import LegalLayout from '../layouts/LegalLayout'

export function AvisoLegalPage() {
  return (
    <LegalLayout>
      <p className="eyebrow">Información legal</p>
      <h1>Aviso legal</h1>
      <p className="notice">
        Plantilla de trabajo. Completa los campos pendientes y solicita revisión profesional antes
        de publicar este documento.
      </p>

      <h2>1. Titular del sitio</h2>
      <p>
        Razón social: [TODO: razón social]
        <br />
        NIF/CIF: [TODO: NIF/CIF]
        <br />
        Domicilio: [TODO: dirección completa]
        <br />
        Email: hola@rycreative.es
        <br />
        Teléfono: [TODO: teléfono real]
      </p>
      <h2>2. Actividad y finalidad del sitio</h2>
      <p className="todo">[TODO: describir la actividad y la finalidad del sitio web]</p>
      <h2>3. Condiciones de uso</h2>
      <p className="todo">[TODO: redactar y revisar las condiciones de uso con un profesional]</p>
      <h2>4. Propiedad intelectual e industrial</h2>
      <p className="todo">
        [TODO: identificar titulares, materiales protegidos, licencias y condiciones de uso]
      </p>
      <h2>5. Responsabilidad</h2>
      <p className="todo">[TODO: redactar el alcance de responsabilidades con revisión profesional]</p>
      <h2>6. Legislación y resolución de conflictos</h2>
      <p className="todo">
        [TODO: completar la información aplicable tras revisión legal para España]
      </p>
      <p className="eyebrow">Última revisión: [TODO: fecha]</p>
    </LegalLayout>
  )
}

export function PrivacidadPage() {
  return (
    <LegalLayout>
      <p className="eyebrow">Protección de datos</p>
      <h1>Política de privacidad</h1>
      <p className="notice">
        Plantilla de trabajo. No es asesoramiento legal: completa cada apartado y revísalo con un
        profesional antes de publicar.
      </p>
      <h2>1. Responsable del tratamiento</h2>
      <p>
        Responsable: [TODO: razón social]
        <br />
        NIF/CIF: [TODO: NIF/CIF]
        <br />
        Dirección: [TODO: dirección completa]
        <br />
        Contacto: hola@rycreative.es
      </p>
      <h2>2. Datos tratados y procedencia</h2>
      <p className="todo">
        [TODO: enumerar los datos recogidos mediante el formulario y cualquier otra vía, y explicar
        su procedencia]
      </p>
      <h2>3. Finalidades y base jurídica</h2>
      <p className="todo">
        [TODO: especificar finalidades y base jurídica para cada tratamiento, con revisión profesional]
      </p>
      <h2>4. Destinatarios y proveedores</h2>
      <p className="todo">
        [TODO: identificar proveedores que acceden a datos, incluido el proveedor del formulario
        cuando se configure]
      </p>
      <h2>5. Transferencias internacionales</h2>
      <p className="todo">[TODO: confirmar si existen y detallar garantías o indicar lo que corresponda]</p>
      <h2>6. Plazos de conservación</h2>
      <p className="todo">[TODO: definir plazos de conservación según cada finalidad]</p>
      <h2>7. Derechos de las personas</h2>
      <p className="todo">
        [TODO: describir cómo ejercer los derechos aplicables y, si procede, cómo presentar una
        reclamación]
      </p>
      <h2>8. Seguridad y cambios</h2>
      <p className="todo">
        [TODO: completar medidas y procedimiento para comunicar cambios tras revisión legal]
      </p>
      <p className="eyebrow">Última revisión: [TODO: fecha]</p>
    </LegalLayout>
  )
}

export function CookiesPage() {
  return (
    <LegalLayout>
      <p className="eyebrow">Cookies y tecnologías similares</p>
      <h1>Política de cookies</h1>
      <p className="notice">
        Plantilla pendiente de auditoría. Completa el inventario real antes de publicar; no se
        presupone aquí qué cookies o tecnologías se utilizan.
      </p>
      <h2>1. Tecnologías utilizadas</h2>
      <p className="todo">
        [TODO: auditar cookies, almacenamiento local, analítica, píxeles y recursos de terceros;
        detallar cuáles se utilizan]
      </p>
      <h2>2. Inventario</h2>
      <p className="todo">
        [TODO: para cada tecnología, indicar nombre, proveedor, finalidad, duración y categoría]
      </p>
      <h2>3. Gestión del consentimiento</h2>
      <p className="todo">
        [TODO: describir cómo se obtiene, conserva y modifica el consentimiento si se incorporan
        tecnologías que lo requieran]
      </p>
      <h2>4. Cómo cambiar las preferencias</h2>
      <p className="todo">
        [TODO: añadir instrucciones para gestionar o retirar las preferencias una vez implementado
        el mecanismo correspondiente]
      </p>
      <p className="eyebrow">Última revisión: [TODO: fecha]</p>
    </LegalLayout>
  )
}

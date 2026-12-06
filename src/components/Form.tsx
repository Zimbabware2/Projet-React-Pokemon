import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

interface FormData {
  username : string;
  
  email: string;
  password: string;
  password_confirm :string;
}

interface Errors {
  email?: string;
  password?: string;
  username? : string;
  password_confirm? : string;
}

const inputStyle: React.CSSProperties = {
  border: "2px solid red",
  minWidth: "200px",
  minHeight: "30px",
  backgroundColor: "white",
  color: "black",
};

export default function LoginForm() {
  const [formData, setFormData] = useState<FormData>({ email: "", password: "", username:"", password_confirm:"" });
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setIsSubmitted(false);
  };

  const validate = (): Errors => {
    const newErrors: Errors = {};
    if (!formData.email.includes("@")) {
      newErrors.email = "Email invalide";
    }
    if (formData.password.length < 6) {
      newErrors.password = "Le mot de passe doit avoir au moins 6 caractères";
    }
    if (formData.username.length < 3 && formData.username.length > 0 ) {
      newErrors.username = "Votre nom d'utilisateur doit contenir au minimum 3 caractère";
    }
    if (formData.username.length == 0 ) {
      newErrors.username = "Vous devez obligatoirement renseignez un nom d'utilisateur";
    }
    if (formData.password != formData.password_confirm) {
      newErrors.password_confirm = "Le 2nd mdp saisie doit être identique au premier";
    }
    return newErrors;
  };

  /* handleSubmit = soumission du formulaire */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); /* annule le comportement par défaut du navigateur :
    par défaut soumettre un form envoie une requête et recharge ou change de page.
    Grace à cette ligne on reste sur la page et on peut envoyer les données à la façon défini par 
    nos fonctions */
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
      console.log("Formulaire valide :", formData);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>


        <div>
          <label htmlFor="username">Username :</label>
          <br />
          <input
            id="username"
            type="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
        </div>
        <div>
          <label htmlFor="email">Mail :</label>
          <br />
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="password">Mot de passe :</label>
          <br />
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>

        <div>
          <label htmlFor="password_confirm">Confirmation du mot de passe :</label>
          <br />
          <input
            id="password_confirm"
            type="password"
            name="password_confirm"
            value={formData.password_confirm}
            onChange={handleChange}
            style={inputStyle}
          />
          {errors.password_confirm && <p style={{ color: "red" }}>{errors.password_confirm}</p>}
        </div>

        <button type="submit">Se Connecter</button>
      </form>

      {isSubmitted && <p style={{ color: "green" }}>Inscription réussie</p>}
      <p>Valeurs actuelles : {JSON.stringify(formData)}</p>
    </div>
  );
}
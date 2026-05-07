import React, { useState } from 'react'; // Importation de React et du hook useState


export default function PhoneNumber() {

  const validPhoneNumber = /^\d{1,10}$/; // Expression régulière pour valider le format du numéro de téléphone

  const [phone, setPhone] = useState(''); // Initialisation de l'état 'phone' avec une chaîne vide

  const handleChange = ({ target }) => { 
    //declare current state and state setter function
    const newPhone = target.value; // Récupération de la nouvelle valeur du champ de saisie
    const isValid = validPhoneNumber.test(newPhone); // Validation de la nouvelle valeur avec l'expression régulière
    if (isValid) {
      setPhone(newPhone); // Mise à jour de l'état 'phone' avec la nouvelle valeur
    } 
  }

  return (
    <div className='phone'>
      <label for='phone-input'>Phone: <span>{phone}</span></label>
      <hr />
      <input id='phone-input' value={phone} onChange={handleChange} />
    </div>
  );
}



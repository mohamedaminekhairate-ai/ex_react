const inscriptions=[ 
    {id:10,nom:'Rami',filiere:'DEV'}, 
    {id:11,nom:'Kamali',filiere:'DEV'}, 
    {id:12,nom:'Fahmi',filiere:'DEV'}, 
    {id:13,nom:'Chaouki',filiere:'DEV'} 
   ]; 

   function add_obj(nom, filiere) {
    const lastId = inscriptions[inscriptions.length - 1].id;
    const newId = lastId + 1;
    inscriptions.push({
      id: newId,
      nom: nom,
      filiere: filiere
    });
  }
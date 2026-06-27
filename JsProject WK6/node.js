 let contactBook = []

 function addContact(name, phone, email) {
   let newContact = {
    name,
    phone, 
    email };
   contactBook.push(newContact)
 }
function searchContact(searchName) { 
    for (let i = 0; i < contactBook.length; i++) {
        if (contactBook[i].name.toLowerCase() === searchName.toLowerCase()) {
            return contactBook[i]; 
        }
    }
    return null; 
}
function listAllContacts() {
  
    contactBook.sort((a, b) => a.name.localeCompare(b.name));
    
    console.log("\n--- All Contacts (Alphabetical) ---");
   
    for (let i = 0; i < contactBook.length; i++) {
        let contact = contactBook[i];
        console.log(`Name: ${contact.name} | Phone: ${contact.phone} | Email: ${contact.email}`);
    }
}

addContact("Samuel Okafor", "08012345678", "samuels@email.com");
addContact("David Okoro", "08087654321", "davidokoro@email.com");
addContact("Faith Johnson", "09011223344", "faith@email.com");
addContact("Emeka Kingsley", "07055667788", "emeka@email.com");
addContact("Wisdom Ebube", "08199887766", "wisdom@email.com");


listAllContacts();


console.log("\n--- Search Results ---");
let matchedPerson = searchContact("David Okoro");

if (matchedPerson !== null) {
    console.log(`Found! Phone: ${matchedPerson.phone}, Email: ${matchedPerson.email}`);
} else {
    console.log("Contact not found.");
}
import Hashids from 'hashids';

// class HashidsEncoder {
//   constructor() {
//     this.hashids = new Hashids(
//       '$%n@p$&$@x0n@t$', 
//       16,               
//       'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
//     );
//   }

//   // Modify the method to encode a string properly
//   encodeClientID(clientCode) {
//     // Convert the clientCode string to an array of characters' char codes
//     const clientCodeArray = Array.from(clientCode).map(char => char.charCodeAt(0));
//     return this.hashids.encode(clientCodeArray); // Encode as an array of numbers (char codes)
//   }

//   decodeClientID(encodedID) {
//     const decodedArray = this.hashids.decode(encodedID);
//     return decodedArray.map(num => String.fromCharCode(num)).join(''); // Convert back to string
//   }
// }

class HashidsEncoder {
    constructor() {
        this.hashids = new Hashids(
            '$%n@p$&$@x0n@t$',
            16,
            'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
        );
    }

    encodeClientID(clientCode) {
        // Assuming clientCode is a number
        console.log(clientCode);
        return this.hashids.encode(Number(clientCode));
    }

    decodeClientID(encodedID) {
        // Will return an array with a single number
        const decoded = this.hashids.decode(encodedID);
        console.log('here we are printing', decoded);
        return decoded;
    }
}

export default HashidsEncoder;

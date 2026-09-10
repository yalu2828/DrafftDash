// package com.example.demo.exception;

// public class ResourceNotFoundException extends RuntimeException{
//     public ResourceNotFoundException(String e)
//     {
//         super(e);
//     }

    
// }
package com.example.demo.exception;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
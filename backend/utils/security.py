from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError, VerificationError
import hashlib

# create argona2 password hasher 
ph = PasswordHasher()


# password hashing function
def password_hash(password:str) -> str:
    return ph.hash(password)

# Password verification function
def  password_verify(
    plain_password: str,
    hashed_password: str,
)-> bool:

    try:
        return ph.verify(hashed_password, plain_password)

    except(VerificationError, VerifyMismatchError):
        return False

 # refresh token hashing function   
def hash_refresh_token(token: str) -> str:

    hashed_token = hashlib.sha256(
        token.encode()
    ).hexdigest()

    return hashed_token
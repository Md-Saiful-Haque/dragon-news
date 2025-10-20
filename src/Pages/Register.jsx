import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthContext';


const Register = () => {
    const { creatUser, setUser, updateUser } = use(AuthContext)
    const [nameError, setNameError] = useState('')
    const navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault();
        const name = e.target.name.value
        if (name.length < 5) {
            setNameError('Name should be more than 5 characters')
            return
        }
        else {
            setNameError('')
        }
        const photo = e.target.photo.value
        const email = e.target.email.value
        const password = e.target.password.value
        console.log(name, photo, email, password)

        creatUser(email, password)
            .then(result => {
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...result.user, displayName: name, photoURL: photo })
                        navigate('/')
                    })
                    .catch(err => {
                        console.log(err.message)
                        setUser(result.user)
                    })
            })
            .catch(err => {
                console.log(err.message)
            })
    }
    return (
        <div className='flex justify-center items-center min-h-screen'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className='text-center text-primary font-semibold my-5 text-2xl'>Register your account</h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        {/* name */}
                        <label className="label font-semibold text-primary">Name</label>
                        <input type="name" name='name' className="input bg-base-200 outline-none" placeholder="Name" required />
                        {nameError && <p className='text-red-500 text-xs'>{nameError}</p>}

                        {/* photo URL */}
                        <label className="label font-semibold text-primary">Photo URL</label>
                        <input type="text" name='photo' className="input bg-base-200 outline-none" placeholder="Photo URL" required />

                        {/* email */}
                        <label className="label font-semibold text-primary">Email</label>
                        <input type="email" name='email' className="input bg-base-200 outline-none" placeholder="Email" required />

                        {/* password */}
                        <label className="label font-semibold text-primary">Password</label>
                        <input type="password" name='password' className="input bg-base-200 outline-none" placeholder="Password" required />

                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                    </fieldset>
                    <p className='text-center my-5'>Already Have An Account ? <Link to={'/auth/login'} className='text-[#F75B5F]'>Login</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Register;


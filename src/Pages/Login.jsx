import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthContext';


const Login = () => {
    const { signIn } = use(AuthContext)
    const location = useLocation()
    const navigate = useNavigate()
    console.log(location)

    const handleLogin = (e) => {
        e.preventDefault();
        const email = e.target.email.value
        const password = e.target.password.value

        signIn(email, password)
            .then((result) => {
                console.log(result.user)
                navigate(`${location.state ? location.state : '/'}`)
            })
            .catch(err => {
                console.log(err.message)
            })
    }

    return (
        <div className='flex justify-center items-center min-h-screen'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className='text-center text-primary font-semibold my-5 text-2xl'>Login your account</h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email */}
                        <label className="label font-semibold text-primary">Email</label>
                        <input type="email" name='email' className="input bg-base-200 outline-none" placeholder="Email" />

                        {/* password */}
                        <label className="label font-semibold text-primary">Password</label>
                        <input type="password" name='password' className="input bg-base-200 outline-none" placeholder="Password" />

                        <div><a className="link link-hover">Forgot password?</a></div>

                        <button className="btn btn-neutral mt-4">Login</button>
                    </fieldset>
                    <p className='text-center my-5'>Dont't Have An Account ? <Link to={'/auth/register'} className='text-[#F75B5F]'>Register</Link></p>
                </form>
            </div>
        </div>
    );
};

export default Login;
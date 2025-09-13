import React from "react";
import { useForm } from "react-hook-form";
import { useIntl, FormattedMessage } from "react-intl";

import LinkTranslated from "../../linkTranslated";
import { Button } from "../../atoms/button";
import "./contact-form.scss";

export const Form = () => {

    const intl = useIntl();
    const { register, handleSubmit, formState: { errors } } = useForm();

    const maxCharacters= 48;
    const contactFormTopicOptions = JSON.parse(intl.formatMessage({id: "contact-form-topic"}));

    return(
        <form className="contact-form" onSubmit={handleSubmit()}>
            <div className="row-wrapper">

                <div className="field-wrapper">
                    <input 
						className="form-field" 
						aria-label={intl.formatMessage({id: "full-name-aria", defaultMessage: "Enter your full name."})}
						aria-required="true" 
						aria-describedby="fullNameField-error" 
						aria-invalid="true" 
						placeholder={intl.formatMessage({id: "full-name", defaultMessage: "Full Name"})} 
						{...register("fullName", { 
							required: true, 
							maxLength: maxCharacters, 
						})}
                    />
                    {errors.fullName && <p id="fullNameField-error" role="alert">{intl.formatMessage({id: "full-name-error", defaultMessage: "Please check your name."})}</p>}
                </div>

                <div className="field-wrapper">
                    <input
                        className="form-field" 
                        aria-label={intl.formatMessage({id: "email-address-aria", defaultMessage: "Enter your email address."})}
                        aria-required="true"
                        aria-describedby="emailField-error"
                        aria-invalid="true" 
                        placeholder={intl.formatMessage({id: "email-address", defaultMessage: "Email Address"})}
                        type={"email"}
                        {...register("email", { 
                            required: true, 
                            maxLength: maxCharacters, 
                            pattern: /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
                        })}
                    />
                    {errors.email && <p id="emailField-error" role="alert">{intl.formatMessage({id: "email-address-error", defaultMessage: "Please enter a valid email."})}</p>}
                </div>  

            </div> 

            <div className="row-wrapper">   

                <div className="field-wrapper">
                    <input 
                    className="form-field"
                    aria-label={intl.formatMessage({id: "contact-number-aria", defaultMessage: "Enter your phone number."})}
                    
                    aria-describedby="contactNumberField-error"
                    placeholder={intl.formatMessage({id: "contact-number", defaultMessage: "Contact Number (+22 222 222 2222)"})}
                    type={"tel"} {...register("contactNumber", { 
                        minLength: 12, 
                        maxLength: 15,
                        pattern: /^[0-9 -]+$/i
                    })}
                    />
                    {errors.contactNumber && <p id="contactNumberField-error" role="alert">{intl.formatMessage({id: "contact-number-error", defaultMessage: "Please enter a valid contact number."})}</p>}
                </div>

                <div className="field-wrapper">
                    <select
                    className={"form-field select-menu"}
                    id="select-menu"
                    aria-required="true"
                    aria-invalid="true"
                    >
						{contactFormTopicOptions.map((topic, index) => (
						    <option key={index} value={index}>{topic}</option>
						))}
                    </select>
                </div>

            </div> 

            <div className="row-wrapper">

                <textarea 
                aria-label={intl.formatMessage({id: "comment-box-aria", defaultMessage: "Write down any comments or questions you may have."})}
                placeholder={intl.formatMessage({id: "comment-box", defaultMessage: "Questions/Comments"})}
                rows={3} {...register("comments")}

            />
            </div>
            <div className="row-wrapper checkbox-container">

                <div className="field-wrapper checkboxes">
                    <div className="checkbox-wrapper"> 
                        <input className="checkbox" type={"checkbox"} id="subscribe" {...register("userSubscribed")}/>
                        <label 
                        className="checkbox-label" 
                        htmlFor="subscribe"
                        >
                        {intl.formatMessage({id: "email-me-info", defaultMessage: "Email me useful info for similar property"})}
                        </label>
                    </div>

                    <div className="checkbox-wrapper"> 
                        <input className="checkbox" type={"checkbox"} required={true} id="agree-to-terms"/>
                        <label 
                        className="checkbox-label" 
                        htmlFor="agree-to-terms"
                        >
                            {<FormattedMessage 
                            id="agree-to-terms"
                            defaultMessage="I agree to the Ubiqus.me <a>Terms and Conditions</a>"
                            values={{
                                a: (...chunks) => (
                                    <LinkTranslated 
                                    className="anchor"
                                    href="/tos"
                                    >
                                        {chunks}
                                    </LinkTranslated>
                                ),
                            }}
                            />}
                        </label>
                    </div>

                </div>
                
                <div className="field-wrapper captcha">

                    {/* 
                    
                    @todo: find a better approach and fix recaptcha

                    <div className="g-recaptcha" data-sitekey={`${process.env.REACT_APP_GRECAPTCHA_KEY}`}></div>*/}
                </div>

            </div>
    
                <Button 
                id={"submit"} 
                buttonType={"dark"} 
                label={intl.formatMessage({id: "submit", defaultMessage: "Contact us"})} 
                type={"submit"}
                />
        </form>
    );
}

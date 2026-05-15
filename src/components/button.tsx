import clsx from 'clsx';
import React, { ComponentProps } from 'react'

interface IButtonProps extends ComponentProps<'button'> {
    icon?: React.ReactNode;
};

const Button = (props: IButtonProps) => {
    return (
        <button
            {...props}
            className={clsx('bg-white/10 cursor-pointer rounded-sm py-2 px-3.5 font-medium text-white font-inter flex items-center gap-4', props.className)}
        >
            {props.title} {props.icon}
        </button>
    )
}

export default Button
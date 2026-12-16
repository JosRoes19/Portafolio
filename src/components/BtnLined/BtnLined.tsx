import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { arrow_right } from '../../data/img/img-data';
import useMobile from '../../hooks/useMobile';
import './btnLined.scss';

interface BtnLinedProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    loadingText?: string;
    noIcon?: boolean;
    to?: string;
    customIcon?: { url: string; alt: string };
    hoverIcon?: { url: string; alt: string };
    customColor?: string;
    hoverColor?: string;
    customWidth?: string;
    customHeight?: string;
    customMobileWidth?: string;
    customMobileHeight?: string;
    asFocused?: boolean;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    loading?: boolean;
    loaderColor?: string;
}

const BLACKS = [
    "#000",
    "#000000",
    "#00000000",
    "black"
]

interface RightElementProps {
    loading: boolean;
    noIcon?: boolean;
    hover: boolean;
    hoverIcon?: { url: string; alt: string };
    customIcon?: { url: string; alt: string };
    asFocused?: boolean;
    getLoaderColor: () => string;
}

const RightElement = ({ loading, noIcon, hover, hoverIcon, customIcon, asFocused, getLoaderColor }: RightElementProps) => {
    if (loading) {
        return (
            <div className="btn-lined-loader" style={{ borderColor: `${getLoaderColor()} transparent transparent transparent` }}>
                <div style={{ borderColor: `${getLoaderColor()} transparent transparent transparent` }}></div>
                <div style={{ borderColor: `${getLoaderColor()} transparent transparent transparent` }}></div>
                <div style={{ borderColor: `${getLoaderColor()} transparent transparent transparent` }}></div>
                <div style={{ borderColor: `${getLoaderColor()} transparent transparent transparent` }}></div>
            </div>
        );
    }
    
    if (!noIcon) {
        let iconSource;
        if (hover && hoverIcon) {
            iconSource = hoverIcon;
        } else if (customIcon) {
            iconSource = customIcon;
        } else {
            iconSource = arrow_right;
        }
        
        return (
            <img 
                src={iconSource.url} 
                alt={iconSource.alt} 
                width={12} height={12}
                style={{ filter: (hover && !hoverIcon) ? "invert(1)" : (asFocused ? "invert(1)" : "invert(0)") }} 
            />
        );
    }
    
    return null;
};

export const BtnLined = ({ 
    text, 
    loadingText,
    onClick,
    to,
    noIcon, 
    customIcon,
    hoverIcon,
    customColor,
    hoverColor,
    customWidth, 
    customMobileWidth, 
    customHeight, 
    customMobileHeight,
    className,
    asFocused,
    loading = false,
    loaderColor,
    disabled,
    onMouseEnter,
    onMouseLeave,
    ...props
}: BtnLinedProps) => {
    const navigate = useNavigate();
    const { isMobile } = useMobile();
    const width = (isMobile ? customMobileWidth : customWidth) ?? "fit-content";
    const height = (isMobile ? customMobileHeight : customHeight) ?? "fit-content";
    const [hover, setHover] = useState(false);

    const getLoaderColor = () => {
        if (loaderColor) return loaderColor;
        if (hover && !asFocused) {
            return hoverColor ?? (BLACKS.includes(customColor ?? "#ffffff") ? "#ffffff" : "#000000");
        }
        return customColor ?? "#ffffff";
    };

    const navigateToTarget = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (loading || disabled) return;
        if (to) {
            navigate(to);
        } else if (onClick) {
            onClick(e);
        }
    };

    const sharedProps = {
        className: `component-btn-lined ${asFocused ? 'as-focuse' : ''} ${loading ? 'loading' : ''} ${className ?? ''}`,
        onClick: navigateToTarget,
        disabled: disabled || loading,
        style: {
            "--custom-color": customColor ?? "#ffffff",
            "--custom-text": hoverColor ?? (BLACKS.includes(customColor ?? "#ffffff") ? "#ffffff" : "#000000"),
            width,
            height,
            cursor: loading ? 'wait' : 'pointer'
        } as React.CSSProperties,
        ...props
    };

    return (
        <button
            {...sharedProps}
            onMouseEnter={(e) => {
                setHover(true);
                onMouseEnter?.(e);
            }}
            onMouseLeave={(e) => {
                setHover(false);
                onMouseLeave?.(e);
            }}
        >
            <span>{loading ? (loadingText ?? text) : text}</span>
            <RightElement 
                loading={loading}
                noIcon={noIcon}
                hover={hover}
                hoverIcon={hoverIcon}
                customIcon={customIcon}
                asFocused={asFocused}
                getLoaderColor={getLoaderColor}
            />
        </button>
    );
};
import type { AvatarInvestigatorProps } from '../lib/types';
import { Photo } from './card';

export const AvatarInvestigator = ({ name, role, roleColor, image }: AvatarInvestigatorProps) => {
	return (
		<div className="text-center">
			<div className="w-24 h-24 mx-auto bg-slate-200 rounded-full mb-4 overflow-hidden">
        <Photo name={name} photo={image} className="w-full h-full" />
			</div>
			<h4 className="font-bold text-dark">{name}</h4>
			<p className={`text-xs ${roleColor} font-bold uppercase tracking-wide`}>{role}</p>
		</div>
	);
};

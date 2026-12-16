import './BannerProjectsView.scss';

import { useScroll } from "../../../hooks/useScroll";

//import { "iconos" } from '../../../data/img/img-data';

export const BannerProjectsView = () => {
    useScroll("section-banner-projects-view");

    return(
        <section className="section-banner-projects-view" id="section-banner-projects-view">
            <div className="section-banner-projects-view-div">

            </div>
        </section>
    )
}